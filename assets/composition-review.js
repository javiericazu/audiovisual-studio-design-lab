/* Phase 2 · shared local design helpers for D27–D29. Not production contracts. */
((host)=>{
"use strict";
const copy=x=>JSON.parse(JSON.stringify(x));
function key(m){const c=copy(m);delete c.rev;delete c.t;if(c.sourceFrames)delete c.framing;return JSON.stringify(c)}
function history(initial,time=0){const items=[{id:"P1",model:copy(initial),time}];return {
 dirty:m=>key(m)!==key(items.at(-1).model),
 save(m,t){if(!this.dirty(m))return null;const p={id:"P"+(items.length+1),model:copy(m),time:t};items.push(p);return copy(p)},
 list:()=>copy(items),get:id=>{const p=items.find(x=>x.id===id);return p?copy(p):null}
}}
function scaleRect(layer,percent){const s=percent/100,w=layer.w*s,h=layer.h*s;if(!Number.isFinite(s)||s<=0||w>100||h>100||w<.1||h<.1)return null;return {w,h}}
function fitRect(bw,bh,sw,sh,fit){const x=bw/sw,y=bh/sh,s=fit==="Contain"?Math.min(x,y):Math.max(x,y);return fit==="Fill"?{sx:x,sy:y}:{sx:s,sy:s}}
function resetLayer(layer,base){if(!base)return false;const fields=["x","y","w","h","rot","op","visible","color","fit","text","font","weight","align","endX","endOp"];for(const k of fields){if(Object.hasOwn(base,k))layer[k]=copy(base[k])}return true}
function applyBaseGeometry(layers,seed){for(const l of layers){const b=seed.find(x=>x.id===l.id);if(!b)continue;for(const k of ["x","y","w","h","endX"])l[k]=b[k];if(l.id==="dimmer")l.visible=b.visible}return layers}
function namespaceSvg(svg,prefix){return svg.replace(/id="([^"]+)"/g,(_,id)=>'id="'+prefix+'-'+id+'"').replace(/url\(#([^)]+)\)/g,(_,id)=>"url(#"+prefix+"-"+id+")")}
host.CompositionReview=Object.freeze({copy,key,history,scaleRect,fitRect,resetLayer,applyBaseGeometry,namespaceSvg});
})(typeof window!=="undefined"?window:this);
