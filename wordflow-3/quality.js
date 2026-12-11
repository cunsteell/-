/* Software WebGL and small screens benefit from vertex lighting. Keep original PBR
   materials so switching quality never recreates the interaction state. */
const gl=render3.getContext(),dbg=gl.getExtension('WEBGL_debug_renderer_info'),adapter=dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):'',software=/swiftshader|llvmpipe|software|basic render/i.test(adapter);
const cheapMaterials=new WeakMap();let cheapTier=null;
function chooseLighting(low){if(cheapTier===low)return;cheapTier=low;
scene.traverse(o=>{if(!o.isMesh)return;const m=o.userData.fullMaterial||o.material;if(!m.isMeshStandardMaterial)return;o.userData.fullMaterial=m;if(!low){o.material=m;return}let fast=cheapMaterials.get(m);if(!fast){fast=new T.MeshLambertMaterial({map:m.map,transparent:m.transparent,opacity:m.opacity,side:m.side,depthWrite:m.depthWrite});fast.color=m.color;fast.emissive=m.emissive;cheapMaterials.set(m,fast)}o.material=fast});render3.shadowMap.enabled=!low}
const priorResize=resize;resize=function(){priorResize();let q=S.options.quality,low=q==='low'||q==='auto'&&software;chooseLighting(low);if(low)render3.setPixelRatio(q==='low'?.48:.56)};

