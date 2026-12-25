const $=i=>document.getElementById(i),id=k=>P.find(p=>p.k===k),FULL=[7.3,0];
let win=[7.3,0],mom=2,S=id('erectus'),W=0,H=0,Y=new Map,raf=0;
// one way of writing a time everywhere: millions with one or two decimals, below one million in full years
const t1=v=>v>=1?`${+v.toFixed(2)} million`:v?Math.round(v*1e6).toLocaleString('en'):'today',ago=v=>v?`${t1(v)} years ago`:'today';
const span=p=>p.a===p.b?`about ${t1(p.a)}`:p.b?p.b>=1?`${+p.a.toFixed(2)} to ${t1(p.b)}`:`${t1(p.a)} to ${t1(p.b)}`:`${t1(p.a)} to today`;
const len=p=>p.a===p.b?'':(d=>d>=1?`${+d.toFixed(1)} million years`:`${(Math.round(d*1e6/1000)*1000).toLocaleString('en')} years`)(p.a-p.b);
const alive=t=>P.filter(p=>p.a===p.b?Math.abs(p.a-t)<=.03*p.a:t<=p.a&&t>=p.b);
const EV=[[3.3,'Oldest stone tools'],[.047,'We mix with Neanderthals']];
const pad=()=>W<600?14:28,X=t=>pad()+(win[0]-t)/(win[0]-win[1])*(W-2*pad()),T=x=>win[0]-(x-pad())/(W-2*pad())*(win[0]-win[1]);
const shown=()=>P.filter(p=>p.a>=win[1]-1e-9&&p.b<=win[0]);
function draw(){
 const L=shown(),top=66,rh=Math.max(19,Math.min(46,(H-top-46)/L.length)),on=new Set(alive(mom)),f=v=>v.toFixed(1);let move=false;
 L.forEach((p,i)=>{const y=top+i*rh,o=Y.get(p.k)??y,n=Math.abs(y-o)<.6||matchMedia('(prefers-reduced-motion:reduce)').matches?y:o+(y-o)*.2;if(n!==y)move=true;Y.set(p.k,n)});
 for(const k of[...Y.keys()])if(!L.some(p=>p.k===k))Y.delete(k);
 const st=[2,1,.5,.2,.1,.05,.02,.01,.005,.002,.001].find(s=>(win[0]-win[1])/s>=(W<600?3:5))||.001,bot=H-34;let h='';
 for(let t=Math.ceil(win[1]/st-1e-6)*st;t<=win[0]+1e-9;t+=st){const x=X(t),v=+t.toFixed(4);h+=`<line class="g" x1="${f(x)}" x2="${f(x)}" y1="52" y2="${bot}"/><text class="ax" x="${f(x)}" y="${bot+20}" text-anchor="${x>W-50?'end':x<50?'start':'middle'}">${v?st>=.1&&win[0]>1?v+' M':(v*1e6).toLocaleString('en'):'Today'}</text>`}
 for(const[t,s]of EV)if(t<win[0]&&t>win[1]){const x=X(t),e=x>W/2;h+=`<line class="evl" x1="${f(x)}" x2="${f(x)}" y1="52" y2="${bot}"/><text class="ev" x="${f(x+(e?-5:5))}" y="${bot-4}" text-anchor="${e?'end':'start'}">${s}</text>`}
 const by=p=>Y.get(p.k)+17;
 for(const p of L){const q=p.p&&id(p.p);if(!q||!Y.has(q.k))continue;const x2=X(p.a),x1=X(Math.max(q.b,Math.min(q.a,p.a))),y1=by(q)+4,y2=by(p)+4,c=Math.max(14,Math.abs(x2-x1)*.5);
  h+=`<path class="k${p.l==='likely'?'':' d'}${S===p||S===q?' s':''}" d="M${f(x1)} ${f(y1)}C${f(x1+(x2>x1+3?c:0))} ${f(y1+(x2>x1+3?0:(y2-y1)*.5))} ${f(x2-c*.6)} ${f(y2)} ${f(x2)} ${f(y2)}"/>`}
 h+=`<line class="now" x1="${f(X(mom))}" x2="${f(X(mom))}" y1="48" y2="${bot}"/>`;
 for(const p of L){const y=by(p),one=p.a===p.b,a=Math.max(-6,X(p.a)),b=Math.min(W+6,X(p.b)),w=one?9:Math.max(4,b-a),x=one?a-4.5:a,s=W<600&&p.n.includes(' ')?p.n.replace(/^(\w)\w+ (?=[a-z])/,'$1. '):p.n,tw=(s.length*7.6+span(p).length*6.7+10),tx=Math.max(6,Math.min(W-tw-6,x));
  h+=`<g class="r${on.has(p)?' on':''}${p===S?' s':''}${one?' one':''}" data-k="${p.k}" tabindex="0" role="button" aria-label="${p.n}, ${span(p)} years ago"><rect class="t" x="${f(Math.min(x,tx))}" y="${f(y-16)}" width="${f(Math.max(w,tw))}" height="26"/><rect class="bar" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${rh<27?5:8}" rx="${rh<27?2.5:4}"/><text x="${f(tx)}" y="${f(y-4)}"><tspan class="nm">${s}</tspan>  ${span(p)}</text></g>`}
 const fk=document.activeElement?.dataset?.k;$('v').innerHTML=h;if(fk)$('v').querySelector(`[data-k="${fk}"]`)?.focus({preventScroll:true});
 $('top').innerHTML=`<b>${ago(mom)[0].toUpperCase()+ago(mom).slice(1)}</b><span>${on.size?`${on.size} known ${on.size>1?'kinds':'kind'} alive`:'No fossils known from this moment'}</span>`;
 $('mo').value=Math.round((win[0]-mom)/(win[0]-win[1])*1000);
 document.querySelectorAll('[data-w]').forEach(b=>{const[o,y]=b.dataset.w.split(',').map(Number);b.setAttribute('aria-pressed',Math.abs(o-win[0])<1e-6&&Math.abs(y-win[1])<1e-6)});
 if(move)later()}
const later=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
const clamp=(o,y)=>{let d=Math.max(.02,Math.min(FULL[0],o-y));if(y<0)y=0;if(y+d>FULL[0])y=FULL[0]-d;win=[y+d,y];mom=Math.max(win[1],Math.min(win[0],mom))};
let an=0;const glide=(o,y)=>{cancelAnimationFrame(an);const[a,b]=win,t0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?0:500,s=t=>{const u=D?Math.min(1,Math.max(0,(t-t0)/D)):1,e=1-(1-u)**3;clamp(a*(o/a)**e,b+(y-b)*e);if(u===1)win=[o,y];later();if(u<1)an=requestAnimationFrame(s)};s(t0)};
const zoom=(k,x)=>{cancelAnimationFrame(an);const t=T(x),d=win[0]-win[1],n=Math.max(.02,Math.min(FULL[0],d*k));clamp(t+(win[0]-t)*n/d,t-(t-win[1])*n/d);later()};
const st=$('st'),lx=e=>e.clientX-st.getBoundingClientRect().left;
st.addEventListener('wheel',e=>{e.preventDefault();if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){const d=e.deltaX/W*(win[0]-win[1]);clamp(win[0]-d,win[1]-d);later()}else zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY*(e.deltaMode?16:1)))*(e.ctrlKey?.012:.004)),lx(e))},{passive:false});
const D=new Map;let mv=0,pd=0;const setM=x=>{mom=Math.max(win[1],Math.min(win[0],T(x)));later()};
st.addEventListener('pointerdown',e=>{D.set(e.pointerId,e.clientX);if(D.size===1)mv=0;pd=0});
addEventListener('pointermove',e=>{if(!D.has(e.pointerId)){if(e.pointerType==='mouse'&&st.contains(e.target))setM(lx(e));return}const o=D.get(e.pointerId);D.set(e.pointerId,e.clientX);if(D.size===1){mv+=Math.abs(e.clientX-o);if(mv>6){const d=(e.clientX-o)/(W-2*pad())*(win[0]-win[1]);clamp(win[0]+d,win[1]+d);later()}}else{mv=99;const[a,b]=[...D.values()],d=Math.abs(a-b);if(pd>10&&d>10)zoom(pd/d,(a+b)/2-st.getBoundingClientRect().left);pd=d}});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{D.delete(e.pointerId);pd=0});
// the drawing is remade on every move, so find the row by position instead of by the clicked element
st.addEventListener('click',e=>{if(mv>6)return;const g=document.elementFromPoint(e.clientX,e.clientY)?.closest('.r');if(g)pick(id(g.dataset.k));else setM(lx(e))});
st.addEventListener('keydown',e=>{const g=e.target.closest?.('.r');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(id(g.dataset.k))}});
$('mo').oninput=e=>{mom=win[0]-e.target.value/1000*(win[0]-win[1]);later()};
$('ctl').onclick=e=>{const b=e.target.closest('[data-w]');if(b)glide(...b.dataset.w.split(',').map(Number))};
$('th').onclick=()=>{const l=document.documentElement.dataset.theme!=='light';document.documentElement.dataset.theme=l?'light':'dark';$('th').textContent=l?'Dark':'Light'};
const row=p=>`<button class="l" type="button" data-k="${p.k}">${p.n}<br><small>${span(p)}${p.b||p.a===p.b?' years ago':''}</small></button>`;
function panel(){const p=S,q=p.p&&id(p.p),kids=P.filter(x=>x.p===p.k),w=P.filter(x=>x!==p&&x.b<=p.a&&x.a>=p.b),src=s=>s.startsWith('si:')?`<a target="_blank" rel="noopener" href="https://humanorigins.si.edu/evidence/human-fossils/species/${s.slice(3)}">Smithsonian Human Origins</a>`:`<a target="_blank" rel="noopener" href="https://doi.org/${s}">${CI[s]}</a>`;
 $('pn').innerHTML=`<h2>${p.n}</h2><h3>When</h3><div class="age">${span(p)[0].toUpperCase()+span(p).slice(1)}${p.b||p.a===p.b?' years ago':''}</div>${len(p)?`<p>${p.b?'Known for':'So far'} about ${len(p)}.</p>`:''}${p.w?`<p>${p.w}</p>`:''}
<button class="b" type="button" data-z="${p.k}">Zoom to this time</button><h3>Where</h3><p>${p.o}</p><h3>About</h3><p>${p.x}</p>
<h3>Likely came from</h3>${q?`<p class="m">${p.l==='likely'?'Widely supported':'Debated'}</p>${row(q)}`:'<p>Not known.</p>'}${kids.length?`<h3>May have led to</h3>${kids.map(row).join('')}`:''}
<h3>Alive at some of the same time</h3>${w.length?w.map(row).join(''):'<p>No others known.</p>'}
<h3>Where these dates come from</h3><p>${p.s.map(src).join('<br>')}</p>
<details><summary>How to read this</summary><p>A bar runs from the oldest to the youngest known fossil. The species probably lived somewhat longer than that. A ring means all fossils come from about one moment.</p><p>Solid lines are widely supported. Dotted lines are common proposals that researchers still debate.</p><p>Oldest stone tools: <a target="_blank" rel="noopener" href="https://doi.org/10.1038/nature14464">Harmand et al. 2015</a>. Mixing with Neanderthals, 50,500 to 43,500 years ago: <a target="_blank" rel="noopener" href="https://doi.org/10.1126/science.adq3010">Iasi et al. 2024</a>.</p></details>`;$('pn').scrollTop=0}
function pick(p){S=p;panel();if(!Y.has(p.k)){const d=win[0]-win[1],m=(p.a+p.b)/2;clamp(m+d/2,m-d/2);if(!shown().includes(p))win=[...FULL]}if(mom>p.a||mom<p.b)mom=(p.a+p.b)/2;later();history.replaceState(null,'','#'+p.k)}
$('pn').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k)pick(id(b.dataset.k));else{const p=S,d=Math.max(p.a-p.b,p.a*.12,.02);mom=(p.a+p.b)/2;glide(Math.min(7.3,p.a+d*.25),Math.max(0,p.b-d*.25))}};
const size=()=>{if(innerWidth<=860)st.style.height=(P.length*29+112)+'px';else st.style.height='';if(st.clientWidth===W&&st.clientHeight===H)return;W=st.clientWidth;H=st.clientHeight;later()};
S=id(location.hash.slice(1))||S;panel();size();new ResizeObserver(size).observe(st);addEventListener('hashchange',()=>{const p=id(location.hash.slice(1));if(p&&p!==S)pick(p)});
