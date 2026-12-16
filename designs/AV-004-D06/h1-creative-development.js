(()=>{"use strict";
if(!window.h1Context)return;
const $=id=>document.getElementById(id),copy=x=>JSON.parse(JSON.stringify(x)),read=()=>window.h1Context.read(),esc=x=>String(x??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),q=new URLSearchParams(location.search);
const master=Object.freeze({id:"M1",revision:"r1",analysis:"A1 r1",duration:64,clock:"Master Audio Time",provenance:"Registered fictional reference; not measured",lyrics:"Not available",protected:true});
const sections=[{id:"Intro",range:[0,16]},{id:"Development",range:[16,48]},{id:"Return",range:[48,64]}];
const narrative={plan:"D24 fixture N1 r1",shot:"N1-P1 r1",range:[12,22],clock:"Master Audio Time · illustrative mapping",intent:"Architectural motif crosses a section boundary",inRef:"A1@r1",actual:"No cross-page retrieval"};
const approaches=["Thematic","Narrative","Abstract"],scopes=["Whole piece","Musical section","Explicit interval","Narrative shot","Resource set","Pending time"];
let seq=0,pinSeq=0,decisions=[],pins=[],fixed=null;
const blank=()=>({id:"H"+(++seq),revision:1,purpose:"",approaches:[],scope:"Pending time",section:"Intro",start:"",end:"",usages:[],narrative:false,association:"",alternative:"",need:"",restriction:""});
function interval(d){if(d.scope==="Musical section")return sections.find(s=>s.id===d.section)?.range||null;if(d.scope==="Narrative shot")return d.narrative?narrative.range:null;if(d.scope!=="Explicit interval"||d.start===""||d.end==="")return null;const a=Number(d.start),b=Number(d.end);return Number.isFinite(a)&&Number.isFinite(b)&&a>=0&&b<=master.duration&&a<b?[a,b]:null}
function ranges(ds){
 const rs=ds.map(interval).filter(Boolean).sort((a,b)=>a[0]-b[0]),merged=[];
 for(const [a,b] of rs){const last=merged[merged.length-1];if(last&&a<=last[1])last[1]=Math.max(last[1],b);else merged.push([a,b])}
 const total=rs.reduce((s,[a,b])=>s+b-a,0),union=merged.reduce((s,[a,b])=>s+b-a,0),gaps=[];let cursor=0;
 for(const [a,b] of merged){if(a>cursor)gaps.push([cursor,a]);cursor=b}if(cursor<master.duration)gaps.push([cursor,master.duration]);
 const bounds=[...new Set(rs.flat())].sort((a,b)=>a-b),overlaps=[];
 for(let i=1;i<bounds.length;i++){const a=bounds[i-1],b=bounds[i],n=rs.filter(r=>r[0]<=a&&r[1]>=b).length;if(n>1)overlaps.push({range:[a,b],count:n})}
 return {intervals:merged,union,uncovered:master.duration-union,gaps,overlapExcess:total-union,overlaps,global:ds.filter(d=>d.scope==="Whole piece").map(d=>d.id),pendingTime:ds.filter(d=>d.scope==="Pending time").map(d=>d.id),resourceOnly:ds.filter(d=>d.scope==="Resource set").map(d=>d.id),invalidTimed:ds.filter(d=>["Musical section","Explicit interval","Narrative shot"].includes(d.scope)&&!interval(d)).map(d=>d.id),meaning:"Timed decisions only; global intention does not assert a placed interval. Not creative/resource completeness or a materialized timeline"}
}
const fmt=r=>r?"["+r[0]+", "+r[1]+") s":"No interval asserted",opts=(list,value)=>list.map(x=>'<option '+(x===value?'selected ':'')+'value="'+esc(x)+'">'+esc(x)+'</option>').join(""),refKey=(s,u)=>s.id+"::"+u.usageId;
function refs(ctx){return ctx.snapshots.flatMap(s=>s.entries.map(u=>({key:refKey(s,u),selection:s.id,context:s.context,workflow:s.workflow,artisticRevision:s.plan?.revision,usage:u})))}
const refFor=(ctx,key)=>refs(ctx).find(r=>r.key===key)||null,selectedRefs=(ctx,d)=>d.usages.map(key=>refFor(ctx,key)).filter(Boolean);
function errors(ctx){return decisions.flatMap(d=>{const e=[];if(!d.purpose.trim())e.push("purpose missing");if(!d.approaches.length)e.push("choose an approach");if(["Musical section","Explicit interval","Narrative shot"].includes(d.scope)&&!interval(d))e.push("valid interval or narrative reference required");if(d.usages.some(key=>!refFor(ctx,key)))e.push("selection reference unavailable");if(d.scope==="Resource set"&&!d.usages.length)e.push("select at least one fixed usage");return e.map(x=>d.id+": "+x)})}
function pack(ctx){
 const chosen=decisions.flatMap(d=>selectedRefs(ctx,d)),selectionIds=[...new Set(chosen.map(r=>r.selection))];
 return {context:ctx.context,workflow:"Sample Hybrid W3 r1",stage:"Creative Development",master:copy(master),artisticPlan:copy(ctx.savedPlan),
 selectionReferences:ctx.snapshots.filter(s=>selectionIds.includes(s.id)).map(s=>({id:s.id,context:s.context,workflow:s.workflow,plan:copy(s.plan),return:s.return})),
 decisions:decisions.map(d=>({...copy(d),interval:interval(d),selectedUsages:copy(selectedRefs(ctx,d)),narrativeReference:d.narrative?copy(narrative):null,narrativeIntersection:d.narrative&&interval(d)?Math.max(0,Math.min(interval(d)[1],narrative.range[1])-Math.max(interval(d)[0],narrative.range[0])):null,provenance:"Interpretative / author decision, fictional",review:"Local draft only"})),
 timedCoverage:ranges(decisions),
 requirements:decisions.filter(d=>d.need.trim()).map(d=>({id:"R-"+d.id,decisionRevision:d.revision,need:d.need,reason:d.purpose,existingReferences:copy(selectedRefs(ctx,d)),strategy:ctx.savedPlan.strategy,restriction:d.restriction,authorization:"Not granted",target:"D25 logical need; no shot/recipe/job"})),
 discrepancies:decisions.flatMap(d=>selectedRefs(ctx,d).filter(r=>r.artisticRevision!==ctx.savedPlan.revision).map(r=>d.id+": "+r.selection+" / "+r.usage.usageId+" references another artistic revision; compare, do not rebind")),
 return:"Visual Production D25 · logical only; D13 later with compatible context",actualOperations:false}
}
const html='<section class="rc-panel vl-section" id="h1-panel"><div class="rc-line"><div><h2>Creative Decisions · H1 v0.2</h2><p class="rc-muted">Coordinate approaches without a new storyboard or timeline.</p></div><span class="rc-tag">Fictional · local session</span></div><div class="vl-note">Master M1 r1 · Analysis A1 r1 · 64 s illustrative · protected. No audio, playback or measured waveform. Creative associations are not measured events.</div><p>Sections (fixture): Intro [0,16) · Development [16,48) · Return [48,64). <a href="../AV-004-D24/prototype.html">D24 design reference only</a> · <a href="../AV-004-D25/prototype.html?mode=stage">D25 design reference only</a></p><div class="rc-actions"><button class="rc-btn" id="h1-add">Add creative decision</button><button class="rc-btn" id="h1-example">Load illustrative decisions</button><a class="rc-step" href="?mode=hybrid&example=1">Review example with fictional C2 selection (reload)</a></div><p class="rc-muted">To reference existing resources: open the Selection tab above, add exact usages in the shared selector below, then pin a local C2 selection. Choose one or more fixed usages here. Earlier pins remain available; S0 belongs to another sample piece and is not a selectable H1 source.</p><div id="h1-decisions"></div><div id="h1-coverage" class="vl-note"></div><div id="h1-needs"></div><h3>Review / logical return</h3><div id="h1-state" role="status"></div><div class="rc-actions"><button class="rc-btn" id="h1-pin">Fix local Hybrid plan</button><button class="rc-btn" id="h1-inspect">Inspect H1 → D25 package</button><button class="rc-btn" disabled>Apply / prepare recipe / transfer</button></div><div id="h1-history"></div><dialog id="h1-dialog" style="width:min(900px,92vw);max-width:92vw"><h2>H1 logical package · local only</h2><pre class="vl-pre" id="h1-json"></pre><button class="rc-btn" id="h1-close">Close</button></dialog></section>';
$("c2-context").insertAdjacentHTML("afterend",html);
function examples(){const ctx=read(),rr=refs(ctx);const a=blank(),b=blank(),c=blank(),d=blank();Object.assign(a,{purpose:"Atmospheric introduction",approaches:["Thematic"],scope:"Musical section",section:"Intro",usages:rr[0]?[rr[0].key]:[],restriction:"Keep exact image revision"});Object.assign(b,{purpose:"Narrative motif continues across sections",approaches:["Narrative","Thematic"],scope:"Explicit interval",start:"12",end:"22",usages:rr[0]?[rr[0].key]:[],narrative:true,association:"Motif anticipates the development section",alternative:"Use a quieter visual reference"});Object.assign(c,{purpose:"Abstract variation, location undecided",approaches:["Abstract"],scope:"Pending time",need:"A new texture candidate if existing references are insufficient",restriction:"No generation authorized"});Object.assign(d,{purpose:"Return to the opening motif",approaches:["Thematic"],scope:"Musical section",section:"Return",usages:rr[1]?[rr[1].key]:[],association:"Creative recall of introduction"});return [a,b,c,d]}
const controlId=(d,k)=>"h1-"+d.id+"-"+k;
const field=(d,k,label,type="text")=>'<label>'+label+'<input id="'+controlId(d,k)+'" class="vl-field" type="'+type+'" '+(type==="number"?'min="0" max="64" step="any" ':'')+'data-hid="'+d.id+'" data-hkey="'+k+'" value="'+esc(d[k])+'"></label>';
function card(d,ctx){
 const rr=refs(ctx);
 return '<article class="rc-panel vl-section" style="border-color:var(--border)"><div class="rc-line"><h3 id="h1-rev-'+d.id+'">'+esc(d.id)+' · local revision '+d.revision+'</h3><button class="rc-btn" data-hremove="'+d.id+'">Remove decision</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:16px"><div>'+field(d,"purpose","Purpose / intention")+'<div role="group" aria-label="Creative approaches">'+approaches.map(a=>'<label style="display:inline-block;margin-right:12px"><input id="'+controlId(d,"approach-"+a)+'" type="checkbox" data-hid="'+d.id+'" data-happroach="'+a+'" '+(d.approaches.includes(a)?'checked':'')+'> '+a+'</label>').join("")+'</div><label>Scope<select id="'+controlId(d,"scope")+'" data-hid="'+d.id+'" data-hkey="scope">'+opts(scopes,d.scope)+'</select></label>'+(d.scope==="Musical section"?'<label>Section<select id="'+controlId(d,"section")+'" data-hid="'+d.id+'" data-hkey="section">'+opts(sections.map(s=>s.id),d.section)+'</select></label>':d.scope==="Explicit interval"?field(d,"start","Start (s)","number")+field(d,"end","Exclusive end (s)","number"):"")+'<p class="rc-muted" id="h1-range-'+d.id+'"></p></div><div><fieldset style="border:1px solid var(--border);border-radius:8px;padding:8px 12px;min-width:0"><legend>Fixed C2 usages (optional)</legend><div style="max-height:160px;overflow:auto">'+(rr.map((x,i)=>'<label style="display:block"><input id="'+controlId(d,"use-"+i)+'" type="checkbox" data-hid="'+d.id+'" data-husage="'+esc(x.key)+'" '+(d.usages.includes(x.key)?'checked':'')+'> '+esc(x.selection+" / "+x.usage.usageId+" / "+x.usage.ref)+'</label>').join("")||'<p class="rc-muted">No fixed C2 selection yet.</p>')+'</div></fieldset><p class="rc-muted" id="h1-refs-'+d.id+'"></p><label><input id="'+controlId(d,"narrative")+'" type="checkbox" data-hid="'+d.id+'" data-hkey="narrative" '+(d.narrative?'checked':'')+'> Reference optional D24 fixture</label><p class="rc-muted" id="h1-narrative-'+d.id+'"></p>'+field(d,"association","Creative association (independent of intersection)")+field(d,"alternative","Alternative / creative note (not a selected asset)")+'</div><div>'+field(d,"need","Pending production need (optional)")+field(d,"restriction","Restrictions / evidence notes")+'<p class="rc-muted" id="h1-need-'+d.id+'"></p></div></div></article>'
}
function renderSummary(){
 const ctx=read(),p=pack(ctx),err=errors(ctx),c=p.timedCoverage,join=x=>x.map(fmt).join(" · ")||"none",num=n=>Number(n.toFixed(6));
 for(const d of decisions){const ir=interval(d),rr=selectedRefs(ctx,d),inter=d.narrative&&ir?Math.max(0,Math.min(ir[1],narrative.range[1])-Math.max(ir[0],narrative.range[0])):null;
 $("h1-rev-"+d.id).textContent=d.id+" · local revision "+d.revision;
 $("h1-range-"+d.id).textContent=(d.scope==="Whole piece"?"Global creative intention; no placed interval asserted":fmt(ir))+" · creative plan only";
 $("h1-refs-"+d.id).textContent=rr.length?rr.map(r=>r.selection+" / "+r.usage.usageId+" · "+r.usage.ref+" · "+r.usage.evidence?.eligibility).join(" | "):"No resource assigned; valid conceptual decision";
 $("h1-narrative-"+d.id).textContent=d.narrative?narrative.plan+" / "+narrative.shot+" · "+fmt(narrative.range)+" · intersection: "+(inter===null?"unknown / no timed scope":num(inter)+" s")+"; creative association independent.":"No narrative reference selected";
 $("h1-need-"+d.id).textContent=d.need.trim()?"Requirement only · no recipe / shot / authorization":rr.length?"Existing reference · actual evidence unknown":"No production requirement recorded";
 }
 $("h1-coverage").innerHTML='<strong>Timed decision coverage · illustrative clock</strong><p>Union: '+num(c.union)+' / 64 s · outside union: '+num(c.uncovered)+' s · overlap excess: '+num(c.overlapExcess)+' s (sum of interval lengths minus union).</p><p>Union: '+esc(join(c.intervals))+'<br>Gaps: '+esc(join(c.gaps))+'<br>Overlapping spans: '+esc(c.overlaps.map(o=>fmt(o.range)+" ×"+o.count).join(" · ")||"none")+'</p><p>Global intention: '+esc(c.global.join(", ")||"none")+' · Pending time: '+esc(c.pendingTime.join(", ")||"none")+' · Resource-only: '+esc(c.resourceOnly.join(", ")||"none")+' · Invalid timed: '+esc(c.invalidTimed.join(", ")||"none")+'</p><small>Not creative/resource completeness, actual placement or composition.</small>';
 const chosen=p.decisions.flatMap(d=>d.selectedUsages);
 $("h1-needs").innerHTML="<h3>Coverage / production needs</h3><p>"+p.decisions.filter(d=>d.selectedUsages.length).length+" decisions reference "+new Set(chosen.map(x=>x.key)).size+" distinct fixed usages / "+new Set(chosen.map(x=>x.usage.ref)).size+" exact resource revisions · "+p.requirements.length+" pending needs.</p>"+p.requirements.map(n=>'<p>'+esc(n.id+" · "+n.need+" · authorization not granted")+'</p>').join("")+p.discrepancies.map(x=>'<p class="vl-note">'+esc(x)+'</p>').join("");
 $("h1-pin").disabled=ctx.dirtyPlan||!decisions.length||!!err.length;
 $("h1-state").textContent=(ctx.dirtyPlan?"Unsaved C2 artistic direction; save before fixing H1. ":"Saved C2 plan P"+ctx.savedPlan.revision+". ")+(err.join("; ")||"Local planning only. ")+(fixed?(JSON.stringify(fixed.payload)===JSON.stringify(p)&&!ctx.dirtyPlan?"Matches fixed H1":"Differs from fixed H1; history unchanged"):"No fixed H1 yet");
 $("h1-history").innerHTML=pins.map(x=>'<div class="rc-line"><span>'+esc(x.id+" · "+x.payload.decisions.length+" decisions · C2 P"+x.payload.artisticPlan.revision)+(x===fixed?" · current":" · earlier")+'</span><button class="rc-btn" data-hinspect="'+x.id+'">Inspect fixed plan</button></div>').join("")||'<p class="rc-muted">No local history. Reload clears this session.</p>';
}
function render(focusId){const ctx=read();$("h1-decisions").innerHTML=decisions.map(d=>card(d,ctx)).join("")||'<p class="rc-muted">No decisions yet. Choose any approach; none preselected.</p>';renderSummary();if(focusId)$(focusId)?.focus({preventScroll:true})}
function edit(e){
 const z=e.target.dataset,d=decisions.find(x=>x.id===z.hid);if(!d)return;
 const before=JSON.stringify(d);
 if(z.happroach){d.approaches=e.target.checked?[...new Set([...d.approaches,z.happroach])]:d.approaches.filter(x=>x!==z.happroach)}
 else if(z.husage){d.usages=e.target.checked?[...new Set([...d.usages,z.husage])]:d.usages.filter(x=>x!==z.husage)}
 else if(["purpose","scope","section","start","end","narrative","association","alternative","need","restriction"].includes(z.hkey)){d[z.hkey]=z.hkey==="narrative"?e.target.checked:e.target.value}
 else return;
 if(JSON.stringify(d)===before)return;
 d.revision++;
 // Only scope changes replace controls. Typing updates the model and derived summaries, not the editor nodes.
 if(z.hkey==="scope")render(e.target.id);else renderSummary();
}
$("h1-panel").addEventListener("input",e=>{if(e.target.type==="text"||e.target.type==="number"){e.stopPropagation();edit(e)}});
$("h1-panel").addEventListener("change",e=>{e.stopPropagation();edit(e)});
$("h1-panel").addEventListener("click",e=>{
 e.stopPropagation();const b=e.target.closest("button");if(!b||b.disabled)return;
 if(b.dataset.hremove){decisions=decisions.filter(x=>x.id!==b.dataset.hremove)}
 else if(b.id==="h1-add"){decisions.push(blank())}
 else if(b.id==="h1-example"){decisions.push(...examples())}
 else if(b.id==="h1-pin"){const ctx=read();if(ctx.dirtyPlan||!decisions.length||errors(ctx).length)return;fixed={id:"H1-S"+(++pinSeq),payload:copy(pack(ctx))};pins.push(fixed)}
 else if(b.dataset.hinspect){const historical=pins.find(x=>x.id===b.dataset.hinspect);if(!historical)return;$("h1-json").textContent=JSON.stringify({historicalFixedPlan:historical,currentFixedId:fixed?.id,simulation:"Immutable local snapshot; no restore or real persistence"},null,2);$("h1-dialog").showModal();return}
 else if(b.id==="h1-inspect"){const ctx=read();$("h1-json").textContent=JSON.stringify({candidate:pack(ctx),unsavedC2Form:ctx.dirtyPlan?ctx.form:null,fixed,history:pins,simulation:"No persistence, no real authorization, no operation"},null,2);$("h1-dialog").showModal();return}
 else if(b.id==="h1-close"){$("h1-dialog").close();return}else return;
 render()
});
if(q.get("example")==="1")decisions=examples();
window.h1Refresh=render;render();
})();