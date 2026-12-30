// Pocket master geometry from public/elxr.svg. Shared by the real-time scene textures.
export function drawMark(ctx: CanvasRenderingContext2D, x:number, y:number, width:number, accent:string) {
  ctx.save();
  ctx.translate(x-width/2,y-width/7.32);
  ctx.scale(width/366,width/366);
  ctx.save(); ctx.translate(0,0);
  ctx.fill(new Path2D("M0 0H88V22H28V39H82V60H28V78H88V100H0Z"),"evenodd"); ctx.restore();
  ctx.save(); ctx.translate(98,0);
  ctx.fill(new Path2D("M0 0H28V76H60C77.2771 76 87.6627 65.7303 96.9187 52.7410L60 0H94L113.6216 28.0309C124.7946 12.8775 138.8905 0 164 0V24C146.7229 24 136.3373 34.2697 127.0813 47.2590L164 100H130L110.3784 71.9691C99.2054 87.1225 85.1095 100 60 100H0Z"),"evenodd"); ctx.restore();
  ctx.save(); ctx.translate(271,0);
  ctx.fill(new Path2D("M0 0H53C78 0 92 12.5 92 34C92 49.5 84 60 70.5 65L95 100H62L40.3 69H28V100H0ZM28 22V47H50C59 47 63 42.5 63 34.5S59 22 50 22Z"),"evenodd"); ctx.restore();
  ctx.fillStyle=accent;
  ctx.save(); ctx.translate(0,0);
  ctx.fill(new Path2D("M152 14C148.48 24.64 136 30.96 136 42A16 16 0 0 0 168 42C168 30.96 155.52 24.64 152 14Z"),"evenodd"); ctx.restore();
  ctx.restore();
}
