/* Finds a Chennai ward from a street, an area or a phone's location. Used by chennai/index.html.
   The data is in places.js (about 90 KB compressed), loaded only when someone starts to look. */
(function(root){
const KEEP={street:1,st:1,road:1,rd:1,salai:1,theru:1,teru:1,veedhi:1,nagar:0,chennai:1,near:1,main:0};
// Tamil letters to rough Latin ones, so a Tamil spelling can match an English street name
const TA={'க':'k','ங':'n','ச':'s','ஞ':'n','ட':'t','ண':'n','த':'t','ந':'n','ப':'p','ம':'m','ய':'y','ர':'r','ல':'l','வ':'v','ழ':'l','ள':'l','ற':'r','ன':'n','ஜ':'s','ஷ':'s','ஸ':'s','ஹ':'','ஃ':''};
const isTa=s=>/[\u0b80-\u0bff]/.test(s);
const words=s=>s.toLowerCase().normalize('NFC').replace(/['’]/g,'').replace(/[^a-z0-9\u0b80-\u0bff]+/g,' ').trim().split(' ').filter(Boolean);
// one spelling for the many ways a name is written in English: Velachery, Velacheri
const fold=w=>w.replace(/zh/g,'l').replace(/([tdbgkps])h/g,'$1').replace(/ck/g,'k').replace(/ee/g,'i').replace(/oo/g,'u').replace(/w/g,'v').replace(/y/g,'i').replace(/(.)\1+/g,'$1');
// only the consonants, for Tamil letters and harder misspellings
const bone=w=>/^\d/.test(w)?w:(isTa(w)?[...w.replace(/்/g,'')].map(c=>TA[c]??'').join(''):w.replace(/ch/g,'s').replace(/zh/g,'l').replace(/[aeiouh]/g,'').replace(/[gcq]/g,'k').replace(/d/g,'t').replace(/[bf]/g,'p').replace(/[jz]/g,'s').replace(/w/g,'v').replace(/x/g,'ks')).replace(/(.)\1+/g,'$1');
const one=s=>s.replace(/(.)\1+/g,'$1');
// names people use for roads that signboards call something else
const ALSO=[[/\bmount r(oa)?d\b/i,'anna salai'],[/\bomr\b/i,'rajiv gandhi salai'],[/\becr\b/i,'east coast road']];
const TAMIL_DROP=/^(தெரு|வீதி|சாலை|ரோடு|சென்னை)$/;
let P=null,E=null,loading=null;
const base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
function load(){
 if(P)return Promise.resolve();
 return loading=loading||new Promise((ok,no)=>{
  const done=()=>{try{P=root.POTRAN_PLACES;index();ok()}catch(e){P=null;loading=null;no(e)}};
  if(root.POTRAN_PLACES)return done();
  const s=document.createElement('script');s.src=base+'places.js';s.onload=done;s.onerror=()=>{loading=null;s.remove();no(Error('places'))};document.head.append(s)});
}
function entry(o,name,ta){const w=words(name);o.w=w.map(fold);o.b=w.map(bone);o.z=one(o.w.join(''));o.bz=one(o.b.join(''));o.f=new Set(o.w);o.t=ta?words(ta):[];o.tz=o.t.join('');return o}
function index(){
 E=P.areas.map(([en,ta,ws],i)=>entry({area:i,en,ta,ws},en,ta)).filter(e=>e.ws.length);
 for(const [i,g] of Object.entries(P.streets)){const a=entry({},P.areas[i][0],P.areas[i][1]);
  for(const [k,list] of Object.entries(g)){const [ws,seat]=k.split(':');
   for(const n of list.split('|'))E.push(entry({area:+i,street:n,ws:ws.split('.').map(Number),seat:seat||'',a},n))}}
}
// Up to `max` matches, best first: {area, en, ta, street, ws, seat}
function search(q,max=6){
 for(const [a,b] of ALSO)q=q.replace(a,b);
 let w=words(q);if(!w.length)return [];const all0=w.map(fold);
 const n=q.trim().match(/^(?:ward|வார்டு)?\s*(\d{1,3})$/i);if(n)return +n[1]>=1&&+n[1]<=200?[{ward:+n[1],ws:[+n[1]]}]:[];
 const strong=w.filter(x=>!KEEP[x]&&!TAMIL_DROP.test(x));if(strong.length)w=strong;
 if(one(w.map(fold).join('')).length<2)return [];
 const ta=isTa(q),f=w.map(fold),b=w.map(bone),z=one(f.join('')),bz=one(b.join('')),tz=w.join(''),out=[];
 for(const e of E){let s=0;
  if(ta){if(e.tz){if(e.tz===tz)s=100;else if(e.tz.startsWith(tz))s=90;else if(w.every(x=>e.t.some(y=>y.startsWith(x))))s=80}}
  else if(e.z===z)s=100;else if(e.z.startsWith(z))s=90;
  else{let own=0;const all=f.every((x,i)=>{const num=/^\d+$/.test(x),hit=y=>num?y.replace(/\D+$/,'')===x:y.startsWith(x);if(e.w.some(hit)){own++;return true}return e.a&&e.a.w.some(hit)});if(all&&own)s=own===f.length?70:60}
  if(!e.street&&s<92&&bz.length>=3&&e.bz===bz)s=92;
  if(!s&&b.join('').length>=3){let own=0;const all=b.every(x=>{if(!x)return true;const hit=y=>x.length<3||/^\d/.test(x)?y===x:y.startsWith(x);if(e.b.some(hit)){own++;return true}return e.a&&e.a.b.some(hit)});if(all&&own)s=own===b.length?30:20}
  if(s)out.push([s+(e.street?0:8)-Math.min(6,Math.abs(e.z.length-z.length)/4)+(!ta&&all0.every(x=>e.f.has(x))?all0.length>1?14:5:0),e])}
 out.sort((x,y)=>y[0]-x[0]||x[1].z.length-y[1].z.length);
 const good=out.length&&out[0][0]>=55?out.filter(o=>o[0]>=50):out;
 return good.slice(0,max).map(o=>o[1])}
// ---- shapes ----
const shapes={};
function rings(kind,k){const id=kind+k;if(shapes[id])return shapes[id];
 return shapes[id]=P[kind][k].split(' ').filter(Boolean).map(s=>{let i=0,x=0,y=0;const r=[],num=()=>{let v=0,h=0,c;do{c=s.charCodeAt(i++)-63;v|=(c&31)<<h;h+=5}while(c>=32);return v&1?~(v>>1):v>>1};while(i<s.length){x+=num();y+=num();r.push([x,y])}return r})}
const inside=(x,y,rs)=>rs.some(r=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[d,e]=r[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c});
const edge=(x,y,rs)=>{let m=1e9;for(const r of rs)for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[j],[d,e]=r[i],L=(d-a)**2+(e-b)**2||1,u=Math.max(0,Math.min(1,((x-a)*(d-a)+(y-b)*(e-b))/L));m=Math.min(m,Math.hypot(x-a-u*(d-a),y-b-u*(e-b)))}return m};
// Wards at a point. The phone says how sure it is (acc, metres); near a border every possible ward comes back.
function at(lat,lon,acc){
 const [a,o,kx,ky]=P.origin,x=(lon-o)*kx,y=(lat-a)*ky,r=Math.max(20,Math.min(200,acc||20))/5,hit=[];
 P.wards.forEach((_,i)=>{const s=rings('wards',i),d=edge(x,y,s);if(inside(x,y,s))hit.push([-d,i+1]);else if(d<=r)hit.push([d,i+1])});
 hit.sort((p,q)=>p[0]-q[0]);
 const ws=hit.length&&-hit[0][0]>=r?[hit[0][1]]:hit.map(h=>h[1]);
 // just outside every ward, such as on the beach: offer the nearest one, but ask
 let ask=false;if(!ws.length){const n=P.wards.map((_,i)=>[edge(x,y,rings('wards',i)),i+1]).sort((p,q)=>p[0]-q[0])[0];if(n[0]<=80){ws.push(n[1]);ask=true}}
 const seat=Object.keys(P.seats).find(k=>{const s=rings('seats',k);return inside(x,y,s)&&edge(x,y,s)*5>=100+(acc||0)})||'';
 return {ws,seat,ask}}
// What sets one ward apart from its neighbours: smaller places in it, then streets found only there.
function signs(ward,area,skip=[]){
 const out=[],no=new Set(skip),add=(n,ta)=>{if(out.length<4&&!no.has(n)){no.add(n);out.push([n,ta||n])}};
 P.areas.forEach(([en,ta,ws],i)=>{if(ws[0]===ward&&ws.length===1&&i!==area&&out.length<2)add(en,ta)});
 const from=i=>{for(const [k,l] of Object.entries(P.streets[i]||{}))if(k.split(':')[0]===String(ward))l.split('|').filter(n=>!/^(\d|main|cross|north |south |east |west )/i.test(n)&&n.length<30).slice(0,4).forEach(n=>add(n))};
 if(area!=null)from(area);if(out.length<3)for(const i in P.streets)from(i);
 return out}
// ---- is a typed street real? ----
const PLAIN=new Set('street st road rd salai theru teru veedhi nagar chennai near main cross colony avenue lane block phase sector north south east west new old extension opposite behind next the and தெரு வீதி சாலை ரோடு சென்னை நகர் அருகில் எதிரில் பின்புறம்'.split(' '));
const own=s=>words(s).filter(w=>!PLAIN.has(w));
// Letters nobody means: no letters at all, one letter held down, keyboard rows, long runs with no vowel
const mash=w=>!/[a-z\u0b80-\u0bff]/.test(w)||/(.)\1{3}/.test(w)||/asdf|sdfg|dfgh|fghj|ghjk|hjkl|qwert|werty|zxcv|xcvb|cvbn|vbnm/.test(w)||/[bcdfghjklmnpqrstvwxz]{6}/.test(w);
const junk=(s,name)=>{const a=words(s),w=own(s);return !a.some(x=>(name?/[a-z\u0b80-\u0bff]/:/[a-z\u0b80-\u0bff]{2}/).test(x))||(w.length>0&&w.every(mash)&&w.some(x=>!/^\d+$/.test(x)))};
// true when a word in it is also in a Chennai street or area name
let V=null;
const known=s=>{if(!V){V={w:new Set,b:new Set,t:new Set};for(const e of E){e.w.forEach(x=>V.w.add(x));e.b.forEach(x=>V.b.add(x));e.t.forEach(x=>V.t.add(x))}}
 return own(s).some(w=>{if(/^\d/.test(w))return false;const b=bone(w);return isTa(w)?V.t.has(w)||(b.length>2&&V.b.has(b)):fold(w).length>2&&(V.w.has(fold(w))||(b.length>3&&V.b.has(b)))})};
const seatsOf=w=>P.wardSeats[w-1]||[];
root.POTRAN_FIND={load,search,junk,known,at,signs,seatsOf,ready:()=>!!P,area:i=>P.areas[i]};
})(window);
