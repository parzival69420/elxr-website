// Shrinks the site's heaviest static assets. Safe to run again: it only reads the
// original sources and overwrites the optimized outputs.
//
//   npm run assets:optimize
//
// 1. Glass wordmarks and bottle stills: PNG -> WebP (alpha kept lossless).
// 2. Fallback skyline: JPG -> WebP.
// 3. Night HDR for city reflections: 1024x512 -> 512x256 (reflections are soft and dim,
//    so the smaller map looks the same and downloads a quarter of the bytes).
// 4. City landmark models: the five landmark GLBs each embedded the same 1024px facade
//    texture. It now lives once in /models/city/landmark-facades.webp and every GLB
//    points at it, so the browser downloads it one time instead of five.
import sharp from "sharp";
import { readFile, writeFile, rm, access } from "node:fs/promises";
import { createHash } from "node:crypto";
import { NodeIO, Format } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";

const exists = (path) => access(path).then(() => true, () => false);
const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

async function toWebp(source, target, quality) {
  if (!(await exists(source))) return;
  const before = (await readFile(source)).length;
  const output = await sharp(source).webp({ quality, alphaQuality: 100, effort: 6, smartSubsample: true }).toBuffer();
  await writeFile(target, output);
  console.log(`${target}: ${kb(before)} -> ${kb(output.length)}`);
}

// --- 1 and 2: images --------------------------------------------------------
for (let i = 0; i < 5; i++) await toWebp(`public/glass/Wordmark${i}.png`, `public/glass/Wordmark${i}.webp`, 90);
for (let i = 0; i < 6; i++) await toWebp(`public/glass/bottle${i}.png`, `public/glass/bottle${i}.webp`, 88);
await toWebp("public/glass/skyline.jpg", "public/glass/skyline.webp", 82);

// --- 3: HDR -----------------------------------------------------------------
function readHdr(buffer) {
  let offset = 0;
  const line = () => { const end = buffer.indexOf(10, offset); const text = buffer.subarray(offset, end).toString(); offset = end + 1; return text; };
  while (line() !== "");
  const [, height, , width] = line().split(" ").map(Number);
  const pixels = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    const row = pixels.subarray(y * width * 4, (y + 1) * width * 4);
    if (buffer[offset] === 2 && buffer[offset + 1] === 2) {
      offset += 4; // new-style RLE scanline
      for (let c = 0; c < 4; c++) {
        let x = 0;
        while (x < width) {
          let count = buffer[offset++];
          if (count > 128) { count -= 128; const value = buffer[offset++]; while (count--) row[(x++) * 4 + c] = value; }
          else while (count--) row[(x++) * 4 + c] = buffer[offset++];
        }
      }
    } else { row.set(buffer.subarray(offset, offset + width * 4)); offset += width * 4; }
  }
  return { width, height, pixels };
}
function toFloat(r, g, b, e) { if (!e) return [0, 0, 0]; const f = 2 ** (e - 136); return [r * f, g * f, b * f]; }
function toRgbe(r, g, b) {
  const max = Math.max(r, g, b);
  if (max < 1e-32) return [0, 0, 0, 0];
  const e = Math.ceil(Math.log2(max) + 1e-9) ; const scale = 256 / 2 ** e;
  return [Math.min(255, Math.floor(r * scale)), Math.min(255, Math.floor(g * scale)), Math.min(255, Math.floor(b * scale)), e + 128];
}
function writeHdr({ width, height, pixels }) {
  const chunks = [Buffer.from(`#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${height} +X ${width}\n`)];
  for (let y = 0; y < height; y++) {
    const out = [2, 2, width >> 8, width & 255];
    for (let c = 0; c < 4; c++) {
      const channel = []; for (let x = 0; x < width; x++) channel.push(pixels[(y * width + x) * 4 + c]);
      let x = 0;
      while (x < width) {
        let run = 1; while (x + run < width && run < 127 && channel[x + run] === channel[x]) run++;
        if (run >= 3) { out.push(128 + run, channel[x]); x += run; continue; }
        let start = x, length = 0;
        while (x < width && length < 128) {
          if (x + 2 < width && channel[x] === channel[x + 1] && channel[x] === channel[x + 2]) break;
          x++; length++;
        }
        out.push(length, ...channel.slice(start, start + length));
      }
    }
    chunks.push(Buffer.from(out));
  }
  return Buffer.concat(chunks);
}
const hdrSource = "public/textures/rooftop-night-1k.hdr";
if (await exists(hdrSource)) {
  const source = await readFile(hdrSource);
  const image = readHdr(source);
  const width = image.width / 2, height = image.height / 2, pixels = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const sum = [0, 0, 0];
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const i = ((y * 2 + dy) * image.width + x * 2 + dx) * 4;
      const value = toFloat(image.pixels[i], image.pixels[i + 1], image.pixels[i + 2], image.pixels[i + 3]);
      for (let c = 0; c < 3; c++) sum[c] += value[c] / 4;
    }
    pixels.set(toRgbe(...sum), (y * width + x) * 4);
  }
  const output = writeHdr({ width, height, pixels });
  await writeFile("public/textures/rooftop-night-512.hdr", output);
  console.log(`rooftop-night-512.hdr: ${kb(source.length)} -> ${kb(output.length)}`);
}

// --- 4: shared landmark texture ---------------------------------------------
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ "meshopt.decoder": MeshoptDecoder, "meshopt.encoder": MeshoptEncoder });
const SHARED = "landmark-facades.webp";
const landmarks = ["empire-state", "one-world-trade", "one-vanderbilt", "hudson-yards-edge", "one-times-square"];
let sharedHash;
for (const name of landmarks) {
  const path = `public/models/city/${name}.glb`;
  const before = (await readFile(path)).length;
  const document = await io.read(path);
  for (const texture of document.getRoot().listTextures()) {
    if (texture.getURI() === SHARED) continue;
    const image = texture.getImage();
    const hash = createHash("md5").update(image).digest("hex");
    if (!sharedHash) { sharedHash = hash; await writeFile(`public/models/city/${SHARED}`, image); }
    if (hash !== sharedHash) { console.warn(`${name}: texture differs from the shared one, left embedded`); continue; }
    texture.setURI(SHARED); // written as an external file next to the GLB
  }
  // Write glTF JSON plus its one binary buffer, then pack them into a GLB by hand so the
  // image stays an external reference instead of being embedded again.
  const { json, resources } = await io.writeJSON(document, { format: Format.GLTF });
  const binUri = json.buffers.find((buffer) => buffer.uri)?.uri;
  const bin = Buffer.from(resources[binUri]);
  json.buffers.forEach((buffer) => { if (buffer.uri === binUri) delete buffer.uri; });
  const pad = (data, fill) => Buffer.concat([data, Buffer.alloc((4 - (data.length % 4)) % 4, fill)]);
  const text = pad(Buffer.from(JSON.stringify(json)), 0x20), body = pad(bin, 0);
  const header = Buffer.alloc(12), jsonHeader = Buffer.alloc(8), binHeader = Buffer.alloc(8);
  header.writeUInt32LE(0x46546c67, 0); header.writeUInt32LE(2, 4); header.writeUInt32LE(12 + 8 + text.length + 8 + body.length, 8);
  jsonHeader.writeUInt32LE(text.length, 0); jsonHeader.writeUInt32LE(0x4e4f534a, 4);
  binHeader.writeUInt32LE(body.length, 0); binHeader.writeUInt32LE(0x004e4942, 4);
  const glb = Buffer.concat([header, jsonHeader, text, binHeader, body]);
  await writeFile(path, glb);
  console.log(`${path}: ${kb(before)} -> ${kb(glb.length)}`);
}
if (sharedHash) console.log(`public/models/city/${SHARED}: shared by ${landmarks.length} landmarks`);

// Remove the PNG originals only after their WebP replacements exist.
if (process.argv.includes("--prune")) {
  for (let i = 0; i < 5; i++) if (await exists(`public/glass/Wordmark${i}.webp`)) await rm(`public/glass/Wordmark${i}.png`, { force: true });
  for (let i = 0; i < 6; i++) if (await exists(`public/glass/bottle${i}.webp`)) await rm(`public/glass/bottle${i}.png`, { force: true });
  if (await exists("public/glass/skyline.webp")) await rm("public/glass/skyline.jpg", { force: true });
  if (await exists("public/textures/rooftop-night-512.hdr")) await rm(hdrSource, { force: true });
}
