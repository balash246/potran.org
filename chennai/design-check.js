// Paste into the browser console on any screen. Returns a list of anything that breaks the design rules (empty = fine).
(()=>{const out=new Set,S=[0,4,8,12,16,24,32,48,64],rem=parseFloat(getComputedStyle(document.documentElement).fontSize)/16,F=[38,32,26,21,17,15],R=[0,8,16,24];
const rgb=c=>{const m=c.match(/^rgba?\(([^)]+)/);return m&&m[1].split(/[ ,/]+/).map(Number)};
const lum=c=>{const f=c.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]};
const cr=(a,b)=>{a=lum(a);b=lum(b);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
const bgOf=e=>{for(;e;e=e.parentElement){const c=rgb(getComputedStyle(e).backgroundColor);if(c&&(c[3]===undefined||c[3]===1))return c}return [255,255,255]};
const nm=e=>e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className?'.'+e.className.replace(/ /g,'.'):'');
for(const e of document.querySelectorAll('header,header *,main,main *,footer,footer *,nav,nav *')){if(e.closest('svg')||!e.getClientRects().length)continue;const c=getComputedStyle(e),b=e.getBoundingClientRect();
for(const p of ['paddingTop','paddingRight','paddingBottom','paddingLeft','rowGap','columnGap','marginTop','marginBottom','marginLeft','marginRight']){const v=parseFloat(c[p]);if(p.match(/^padding(L|R)/)&&e.matches('header'))continue;if(!isNaN(v)&&!S.includes(v)&&!(p.startsWith('margin')&&(e.matches('main,header,footer,.say'))))out.add(`${nm(e)} ${p} ${v}`)}
if(!R.includes(parseFloat(c.borderTopLeftRadius)))out.add(`${nm(e)} radius ${c.borderTopLeftRadius}`);
const own=[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim());
if(own||e.matches('input,select,textarea')){const fs0=0,fs=parseFloat(c.fontSize)/rem;if(!(e.closest('nav')&&(rem!==1||innerWidth<600))&&!F.some(x=>Math.abs(x-fs)<.02))out.add(`${nm(e)} font ${fs}`);const k=cr(rgb(c.color),bgOf(e));if(k<4.5)out.add(`${nm(e)} contrast ${k.toFixed(2)}`);if(b.right>innerWidth+1||e.scrollWidth>e.clientWidth+1&&c.display!=='inline'&&!e.matches('select,input'))out.add(`${nm(e)} overflow "${e.textContent.slice(0,30)}"`)}
if(e.matches('input,select,textarea,.btn')){const k=cr(rgb(c.borderTopColor),bgOf(e.parentElement));if(k<3)out.add(`${nm(e)} border contrast ${k.toFixed(2)}`)}
if(e.matches('a,button,input,select,textarea,summary')&&(b.height<44||b.width<44))out.add(`${nm(e)} target ${b.width|0}x${b.height|0} "${e.textContent.slice(0,20)}"`)}
const g=document.querySelectorAll('main .btn.go').length;if(g>1)out.add('prominent buttons '+g);const h=document.querySelectorAll('main h1').length;if(h!==1)out.add('h1 count '+h);
if(document.documentElement.scrollWidth>innerWidth)out.add('page wider than screen '+document.documentElement.scrollWidth);return [...out]})()
