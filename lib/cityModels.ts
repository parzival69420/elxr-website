

export const CITY_MODEL_FILES = [
  "architecture-kit",
  "street-kit",
  "one-times-square",
  "empire-state",
  "one-world-trade",
  "one-vanderbilt",
  "hudson-yards-edge",
] as const;

export const cityModelUrl = (file: string) => `/models/city/${file}.glb`;

/** The five landmark GLBs share one facade texture (scripts/optimize-assets.mjs). Warming it
 *  with the models fills the HTTP cache, so three's texture request never waits on the network. */
export const CITY_SHARED_TEXTURE = "/models/city/landmark-facades.webp";

/** Starts the model downloads from an inline script, before any bundle has loaded.
 *  The fetches are picked up by `prefetchCityModels` once the page's JS runs. */
export const cityModelsInlineScript = `window.__elxrCityFetches=${JSON.stringify(
  Object.fromEntries(CITY_MODEL_FILES.map((file) => [file, cityModelUrl(file)])),
)};for(var k in window.__elxrCityFetches)window.__elxrCityFetches[k]=fetch(window.__elxrCityFetches[k]).catch(function(){});fetch(${JSON.stringify(CITY_SHARED_TEXTURE)}).catch(function(){});`;

declare global {
  interface Window {
    __elxrCityFetches?: Record<string, Promise<Response | undefined>>;
  }
}

// Native response decoding avoids retaining and re-copying every network chunk.
let pending: Promise<Map<string, ArrayBuffer>> | undefined;
export function prefetchCityModels() {
  return pending ??= Promise.all(CITY_MODEL_FILES.map(async (file) => {
    const url = cityModelUrl(file);
    try {
      const response = await (window.__elxrCityFetches?.[file] ?? fetch(url));
      if (response?.ok) return [url, await response.arrayBuffer()] as const;
    } catch {
      // The renderer retries a missing URL through its normal loader.
    }
    return null;
  })).then(entries => {
    delete window.__elxrCityFetches;
    return new Map(entries.filter(entry => entry !== null));
  });
}
