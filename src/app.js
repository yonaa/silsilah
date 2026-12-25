const $=i=>document.getElementById(i),SV='http://www.w3.org/2000/svg',el=(t,p,c)=>{const e=document.createElementNS(SV,t);if(c)e.setAttribute('class',c);p.append(e);return e};
const still=matchMedia('(prefers-reduced-motion:reduce)');
T.forEach((n,i)=>{n.i=i;n.ch=[]});T.forEach(n=>{if(n.p>=0)T[n.p].ch.push(n)});
const US=T.find(n=>n.s==='Homo sapiens'),up=n=>{const o=[n];while(n.p>=0)o.push(n=T[n.p]);return o},HU=new Set(up(US));
const lca=(a,b)=>{const s=new Set(up(a));return up(b).find(x=>s.has(x))};
const by=s=>T.find(n=>n.s===s);
const CROSS=[['Homo sapiens neanderthalensis','Homo sapiens','Many people today carry some Neanderthal DNA (Green et al. 2010).'],['Homo sapiens ssp. Denisova','Homo sapiens','Some people today carry Denisovan DNA, in at least two waves (Browning et al. 2018).'],['Homo sapiens neanderthalensis','Homo sapiens ssp. Denisova','One bone comes from a child of a Neanderthal mother and a Denisovan father (Slon et al. 2018).'],['Alphaproteobacteria','Eukaryota','A bacterium related to this group moved into our ancestor’s cell and became the mitochondria.'],['Cyanobacteria','=Plants, algae and their kin','A blue-green bacterium moved into an early plant cell and became the part that catches sunlight.']].map(([a,b,t])=>({a:by(a),b:by(b),t}));
let S=T[0],REL=null,W=0,H=0,cam={x:0,y:0,k:1},G=new Map,LB=new Map,fly=0,rq=0;
// ---------- one fixed map (places worked out in src/layout.js); every group knows the box around its branches ----------
const box=n=>{n.b=[n.u,n.v,n.u,n.v];n.w=n.ch.length?0:1;for(const c of n.ch){box(c);n.w+=c.w;n.b=[Math.min(n.b[0],c.b[0]),Math.min(n.b[1],c.b[1]),Math.max(n.b[2],c.b[2]),Math.max(n.b[3],c.b[3])]}n.R=22*Math.sqrt(n.w)};box(T[0]);
const KM=3.4,PT=48,PB=()=>W<600?118:72,midY=k=>(PB()-PT)/2/k,fitK=n=>Math.min(n.ch.length?KM*.8:KM,(W-(W<600?70:200))/(n.b[2]-n.b[0]+1),(H-PT-PB()-50)/(n.b[3]-n.b[1]+1)),kMin=()=>fitK(T[0])*.75;
const xy=n=>[(n.u-cam.x)*cam.k+W/2,(n.v-cam.y)*cam.k+H/2],f1=v=>v.toFixed(1),clip=(v,a,b)=>Math.max(a,Math.min(b,v));
const cls=n=>(HU.has(n)?' h':'')+(REL&&REL.has(n)&&!HU.has(n)?' r':'')+(n.f.includes('x')?' k':'');
// how far a branch has faded depends only on how small its group is on screen, so zooming in always brings more forward
const seen=n=>{const o=n.p<0?1:clip((T[n.p].R*cam.k-6)/30,.34,1);return HU.has(n)||REL&&REL.has(n)?Math.max(.8,o):o};
function elm(n){let g=G.get(n);if(g)return g;g={};g.e=el('path',$('E'));g.g=el('g',$('N'),'n');g.t=el('circle',g.g,'t');g.c=el('circle',g.g);g.l=el('text',g.g);g.g.dataset.i=n.i;g.g.setAttribute('role','button');g.g.setAttribute('aria-label',n.c);G.set(n,g);return g}
const drop=n=>{const g=G.get(n);if(g){g.e.remove();g.g.remove();G.delete(n)}};
function draw(){const vis=[];
 for(const n of T){const o=seen(n),[x,y]=xy(n),q=n.p>=0?T[n.p]:null,p=q?xy(q):[x,y],m=60;
  if(o<.03||Math.max(x,p[0])<-m||Math.min(x,p[0])>W+m||Math.max(y,p[1])<-m||Math.min(y,p[1])>H+m){drop(n);continue}
  const g=elm(n),sz=n.R*cam.k,r=n.ch.length?clip(2.2+Math.sqrt(sz)*.45,2.4,11):clip(cam.k*2.2,1.8,6);n.dot=r;vis.push(n);
  g.g.setAttribute('class','n'+cls(n)+(n===S?' s f':''));g.g.setAttribute('transform',`translate(${f1(x)} ${f1(y)})`);g.g.style.opacity=o.toFixed(2);g.c.setAttribute('r',f1(r));g.t.setAttribute('r',f1(clip(sz*.6,r+2,22)));g.g.setAttribute('tabindex',LB.has(n)?0:-1);
  if(!q)continue;const w=n.i%2?.1:-.1,dx=x-p[0],dy=y-p[1];g.e.setAttribute('class','e'+cls(n).replace(' k',''));g.e.style.opacity=o.toFixed(2);
  g.e.setAttribute('d',`M${f1(p[0])} ${f1(p[1])}C${f1(p[0]+dx/3-dy*w)} ${f1(p[1]+dy/3+dx*w)} ${f1(p[0]+dx*2/3+dy*w)} ${f1(p[1]+dy*2/3-dx*w)} ${f1(x)} ${f1(y)}`)}
 $('X').innerHTML=CROSS.map(o=>{const A=xy(o.a),B=xy(o.b),v=Math.min(seen(o.a),seen(o.b)),dx=B[0]-A[0],dy=B[1]-A[1];return v<.3?'':`<path class="x" style="opacity:${(v*.6).toFixed(2)}" d="M${f1(A[0])} ${f1(A[1])}Q${f1((A[0]+B[0])/2-dy*.2)} ${f1((A[1]+B[1])/2+dx*.2)} ${f1(B[0])} ${f1(B[1])}"/>`}).join('');
 labels(vis)}
// short date beside a name
const when=([a,b])=>{const g=a>=1000,v=x=>g?(x/1000).toFixed(1):x<10?String(+x.toFixed(1)):String(Math.round(x));return(v(a)===v(b)?v(a):v(a)+'–'+v(b))+(g?' billion':' million')};
// names: biggest groups first, our line ahead of its size; a name with no free spot stays a dot
const mc=document.createElement('canvas').getContext('2d'),TW=new Map,wide=(s,fs,wt)=>{const k=wt+s;let w=TW.get(k);if(!w){mc.font=`${wt} 100px "Libre Franklin",sans-serif`;TW.set(k,w=mc.measureText(s).width/100)}return w*fs};
let UI=[];const ui=()=>{const s=$('st').getBoundingClientRect();UI=[];for(const e of[...$('tr').children,$('zm'),$('key')]){const r=e.getBoundingClientRect();if(r.width)UI.push([r.left-s.left-4,r.top-s.top-2,r.right-s.left+4,r.bottom-s.top+2])}};
function labels(vis){const bx=UI.slice(),old=LB;LB=new Map;const hit=(a,b,c,d)=>bx.some(q=>a<q[2]&&c>q[0]&&b<q[3]&&d>q[1]);
 const pr=n=>(n===S?1e6:0)+n.R*(HU.has(n)||REL&&REL.has(n)?2.2:1)*(old.has(n)?1.25:1);
 const L=vis.filter(n=>n===S||seen(n)>.4).sort((a,b)=>pr(b)-pr(a));
 for(const n of L)if(n.R*cam.k>26){const[x,y]=xy(n);bx.push([x-5,y-5,x+5,y+5,n])}
 for(const n of vis){const g=G.get(n);g.l.style.opacity=0}
 for(const n of L){if(LB.size>70)break;const[x,y]=xy(n);if(x<0||y<0||x>W||y>H)continue;const sz=n.R*cam.k,fs=Math.round(clip(9.5+Math.sqrt(sz)*.42,W<600?11:12,W<600?14:17)),wt=n===S?700:HU.has(n)?600:400;
  const s=n.c+(W>=600&&n.a&&sz>70?' · '+when(n.a):''),w=wide(s,fs,wt),o=n.dot+4,mx=clip(0,w/2+5-x,W-w/2-5-x);
  const V=[['start',o,fs*.35,x+o,y-fs*.6,x+o+w,y+fs*.6],['end',-o,fs*.35,x-o-w,y-fs*.6,x-o,y+fs*.6],['middle',0,-o,x-w/2,y-o-fs*.9,x+w/2,y-o+fs*.25],['middle',0,o+fs*.75,x-w/2,y+o-fs*.1,x+w/2,y+o+fs]];if(n===S)V.push(['middle',mx,-o,x+mx-w/2,y-o-fs*.9,x+mx+w/2,y-o+fs*.25],['middle',mx,o+fs*.75,x+mx-w/2,y+o-fs*.1,x+mx+w/2,y+o+fs]);
  const was=V[old.get(n)];if(was)V.unshift(was);const me=bx.findIndex(b=>b[4]===n),mb=me>=0?bx.splice(me,1)[0]:null;
  const v=V.find(b=>b[3]>3&&b[5]<W-3&&b[4]>3&&b[6]<H-3&&!(n===S?UI.some(q=>b[3]<q[2]&&b[5]>q[0]&&b[4]<q[3]&&b[6]>q[1]):hit(b[3],b[4],b[5],b[6])));if(mb)bx.push(mb);if(!v)continue;
  bx.push([v[3]-3,v[4],v[5]+3,v[6]]);LB.set(n,V.lastIndexOf(v)-(was?1:0));const l=G.get(n).l;if(l.textContent!==s)l.textContent=s;l.setAttribute('font-size',fs);l.setAttribute('text-anchor',v[0]);l.setAttribute('x',f1(v[1]));l.setAttribute('y',f1(v[2]));l.style.opacity=1}}
const later=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;where();draw()})};
// ---------- moving about ----------
function bound(){cam.k=clip(cam.k,kMin(),KM);const r=T[0].b;cam.x=clip(cam.x,r[0],r[2]);cam.y=clip(cam.y,r[1],r[3])}
function flyTo(x,y,k,anim=true){cancelAnimationFrame(fly);k=clip(k,kMin(),KM);const a={...cam},D=anim&&!still.matches?clip(420+Math.abs(Math.log(k/a.k))*230+Math.hypot(x-a.x,y-a.y)*Math.min(k,a.k)*.25,420,1500):0,t0=performance.now();
 // far apart: pull back first so both ends are seen on the way
 const dist=Math.hypot(x-a.x,y-a.y),low=dist?Math.min(a.k,k,Math.max(kMin(),Math.min(W,H)*.8/dist)):Math.min(a.k,k),dip=Math.log(Math.min(a.k,k)/low);
 const step=t=>{const u=D?clip((t-t0)/D,0,1):1,e=u<.5?4*u*u*u:1-(2-2*u)**3/2;cam.k=Math.exp(Math.log(a.k)+(Math.log(k)-Math.log(a.k))*e-dip*Math.sin(Math.PI*u)**2);
  const q=Math.abs(k/a.k-1)<.02?e:(1/a.k-1/(a.k*(k/a.k)**e))/(1/a.k-1/k),m=dip>.05?e:q;cam.x=a.x+(x-a.x)*m;cam.y=a.y+(y-a.y)*m;where();draw();if(u<1)fly=requestAnimationFrame(step);else fly=0};step(t0)}
const goTo=(n,anim)=>n.ch.length?flyTo((n.b[0]+n.b[2])/2,(n.b[1]+n.b[3])/2+midY(fitK(n)),fitK(n),anim):flyTo(n.u,n.v,2.2,anim);
const pick=(n,anim)=>{S=n;panel();goTo(n,anim);history.replaceState(null,'','#'+n.id)};
const halt=()=>{cancelAnimationFrame(fly);fly=0};
function zoom(f,x=W/2,y=H/2){halt();const k=clip(cam.k*f,kMin(),KM),wx=cam.x+(x-W/2)/cam.k,wy=cam.y+(y-H/2)/cam.k;cam={k,x:wx-(x-W/2)/k,y:wy-(y-H/2)/k};bound();later()}
$('st').addEventListener('wheel',e=>{e.preventDefault();const r=$('st').getBoundingClientRect();zoom(Math.exp(-clip(e.deltaY*(e.deltaMode?16:1),-80,80)*(e.ctrlKey?.012:.0035)),e.clientX-r.left,e.clientY-r.top)},{passive:false});
const P=new Map;let mv=0,pd=0;
$('st').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;halt();P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1)mv=0;pd=0});
addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];P.set(e.pointerId,n);
 if(P.size===1){mv+=Math.hypot(n[0]-o[0],n[1]-o[1]);if(mv>6){$('st').classList.add('drag');cam.x-=(n[0]-o[0])/cam.k;cam.y-=(n[1]-o[1])/cam.k;bound();later()}}
 else{mv=99;const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),r=$('st').getBoundingClientRect();if(pd)zoom(d/pd,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);pd=d}});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{P.delete(e.pointerId);pd=0;$('st').classList.remove('drag')});
$('N').addEventListener('click',e=>{const g=e.target.closest('.n');if(g&&mv<=6)pick(T[g.dataset.i])});
$('N').addEventListener('keydown',e=>{const g=e.target.closest('.n');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(T[g.dataset.i])}});
addEventListener('keydown',e=>{if(e.target.closest('input'))return;const d=80/cam.k,m={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[e.key];if(m&&(e.target===document.body||e.target.closest('#st'))){e.preventDefault();halt();cam.x+=m[0];cam.y+=m[1];bound();later()}else if(e.key==='+'||e.key==='=')zoom(1.4);else if(e.key==='-')zoom(1/1.4)});
const press=f=>flyTo(cam.x,cam.y,cam.k*f);
$('zi').onclick=()=>press(1.8);$('zo').onclick=()=>press(1/1.8);$('all').onclick=()=>goTo(T[0]);
$('us').onclick=()=>pick(S===US?T[0]:HU.has(S)?S.ch.find(c=>HU.has(c)):lca(S,US));
$('th').onclick=()=>{const l=document.documentElement.dataset.theme!=='light';document.documentElement.dataset.theme=l?'light':'dark';$('th').textContent=l?'Dark':'Light'};
// the trail names the smallest group that still fills the view
let AT=null;function where(){let n=T[0];while(cam.k>fitK(T[0])*1.05){const c=n.ch.find(c=>c.ch.length&&cam.x>=c.b[0]&&cam.x<=c.b[2]&&cam.y>=c.b[1]&&cam.y<=c.b[3]&&Math.max((c.b[2]-c.b[0])*cam.k/W,(c.b[3]-c.b[1])*cam.k/H)>.76);if(!c)break;n=c}
 const us=S===US?'Start again':HU.has(S)?'Next step to us':'Back to our line';if($('us').textContent!==us){$('us').textContent=us;AT=null}
 if(n===AT)return;AT=n;const u=up(n).reverse(),k=W<600?1:3,s=u.length>k+1?[u[0],null,...u.slice(-k)]:u;
 $('tr').innerHTML=s.map(m=>!m?'<span class="m">…</span>':m===n?`<b>${m.c}</b>`:`<button type="button" data-i="${m.i}">${m.c}</button><span class="m">›</span>`).join('');ui()}
$('tr').onclick=e=>{const b=e.target.closest('button');if(b)pick(T[b.dataset.i])};
// ---------- panel ----------
const SRC={moody:['Moody et al. 2024','10.1038/s41559-024-02461-1','genes'],parfrey:['Parfrey et al. 2011','10.1073/pnas.1110633108','genes'],reis:['dos Reis et al. 2015','10.1016/j.cub.2015.09.066','genes'],benton:['Benton et al. 2015','10.26879/424','fossils'],misof:['Misof et al. 2014','10.1126/science.1257570','genes'],betts:['Betts et al. 2018','10.1038/s41559-018-0644-x','genes'],atp:['Mahendrarajah et al. 2023','10.1038/s41467-023-42924-w','genes'],fournier:['Fournier et al. 2021','10.1098/rspb.2021.0675','genes'],szantho:['Szánthó et al. 2025','10.1038/s41559-025-02851-z','genes'],morris:['Morris et al. 2018','10.1073/pnas.1719588115','genes']};
const nf=v=>v>=100?Math.round(v).toLocaleString('en'):String(+v.toFixed(1)),ma=([a,b])=>a>=1000?`${(a/1000).toFixed(1)} to ${(b/1000).toFixed(1)} billion years ago`.replace(/^([\d.]+) to \1 /,'About $1 '):b<=1?`${(a*1e6).toLocaleString('en')} to ${(b*1e6).toLocaleString('en')} years ago`:a===b?`About ${nf(a)} million years ago`:`${nf(a)} to ${nf(b)} million years ago`;
function age(n){ // no date of its own: say which dated groups it falls between
 if(n.a)return`<div class="age">${ma(n.a)}</div><small>When the branches inside split, from ${SRC[n.a[2]][2]} (${SRC[n.a[2]][0]})</small>`;
 const o=up(n).slice(1).find(x=>x.a);let y=0;const w=k=>{if(k!==n&&k.a){y=Math.max(y,k.a[0]);return}k.ch.forEach(w)};w(n);
 if(!o)return'<small>No date in the studies used here.</small>';
 return`<small>No date of its own here. It is younger than ${o.c.toLowerCase()} (at most ${nf(o.a[1])} million years)${y?` and older than ${nf(y)} million years`:''}.</small>`}
const row=n=>`<button class="l" type="button" data-i="${n.i}">${n.c}${n.sp>1?` <small>${n.sp.toLocaleString('en')} species</small>`:''}${n.a?`<br><small>Split ${ma(n.a).replace(/^About/,'about')}</small>`:''}</button>`;
const EV={'Gnathostomata (superclass in phylum Chordata)':'the nerve that detours around your heart','=Lungfish and four-limbed animals':'why you can choke','Tetrapoda':'hiccups','Amniota':'the fold in the corner of your eye','Mammalia':'goosebumps','Primates':'the grasp reflex of babies','Hominoidea':'your tailbone','=Human line':'back pain and wisdom teeth'};
function panel(){const n=S,m=lca(n,US),steps=up(US).indexOf(m),d=n.a&&n.a[1]<=500?Math.round((n.a[0]+n.a[1])/2):0,x=CROSS.filter(o=>o.a===n||o.b===n);
 $('pn').innerHTML=`<h2>${n.c}</h2><p class="m">${n.s[0]==='='?'No single formal name':`<i>${n.s.replace(/ \(.*| ssp\./g,'')}</i>`}${n.sp>1?` · ${n.sp.toLocaleString('en')} species in the Open Tree of Life`:''}</p>
${n.f.includes('x')?'<span class="tag">Extinct</span>':''}${n.f.includes('?')?'<span class="tag">Exact place uncertain</span>':''}
${n.x?`<p>${n.x}${n.r.length?` <small>Source: ${n.r.map(s=>s.startsWith('si:')?`<a target="_blank" rel="noopener" href="https://humanorigins.si.edu/evidence/human-fossils/species/${s.slice(3)}">Smithsonian</a>`:`<a target="_blank" rel="noopener" href="https://doi.org/${s}">${REF[s]}</a>`).join(', ')}</small>`:''}</p>`:''}${n.ch.length||n.a?age(n):''}
${n===US?'<h3>You are here</h3><p>'+(up(US).length-1)+' branching points from the first shared ancestor to us.</p>':HU.has(n)?`<h3>On our line</h3><p>We are ${steps} ${steps>1?'steps':'step'} further along.</p>`:`<h3>How are we related?</h3><p>Our line and this one split inside <b>${m.c.toLowerCase()}</b>.</p>${m.a?`<p class="m">${ma(m.a)}</p>`:age(m)}<button class="b p" type="button" data-rel="${n.i}">Show where we split</button>`}
${x.map(o=>`<h3>Mixed with ${(o.a===n?o.b:o.a).c.toLowerCase()}</h3><p>${o.t}</p>`).join('')}
${EV[n.s]||d>0?`<h3>See more</h3>${d>0?`<a class="b" target="_blank" rel="noopener" href="https://yonaa.github.io/ancient-dots/app/#t=${d}">Earth ${d} million years ago</a>`:''}${EV[n.s]?`<p>Still in your body: ${EV[n.s]}.</p><a class="b" target="_blank" rel="noopener" href="https://yonaa.github.io/sisa-evolusi/">Open Evo Remnants</a>`:''}`:''}
${n===T[0]?'<h3>See more</h3><p>What evolution left behind in your body.</p><a class="b" target="_blank" rel="noopener" href="https://yonaa.github.io/sisa-evolusi/">Open Evo Remnants</a>':''}
${up(n).some(x=>x.s==='=Human line')?'<h3>Who lived when</h3><a class="b p" href="human.html">Open the human timeline</a>':''}
${n.ch.length?`<h3>Branches</h3>${n.ch.map(row).join('')}`:''}
<details><summary>About this map</summary><p>${T.length} chosen groups, out of more than 2 million species. The branches follow the Open Tree of Life, with a few groups added from the studies below. Where three or more branches leave one point, their order is simplified or not settled.</p><p>Dates are ranges. Those from fossils give the youngest and oldest age the fossils allow. Those from genes are estimates from how much DNA has changed, checked against fossils. Studies can differ a lot, especially for the oldest groups.</p><p>${Object.values(SRC).concat([['Open Tree of Life (Hinchliff et al. 2015)','10.1073/pnas.1423041112'],['Burki et al. 2020, complex cells','10.1016/j.tree.2019.08.008'],['Eme et al. 2023, Asgard archaea','10.1038/s41586-023-06186-2'],['Schultz et al. 2023, comb jellies','10.1038/s41586-023-05936-6'],['Hublin et al. 2017','10.1038/nature22336'],['Green et al. 2010','10.1126/science.1188021'],['Browning et al. 2018','10.1016/j.cell.2018.02.031'],['Slon et al. 2018','10.1038/s41586-018-0455-x']]).map(s=>`<a target="_blank" rel="noopener" href="https://doi.org/${s[1]}">${s[0]}</a>`).join('<br>')}</p></details>`;$('pn').scrollTop=0}
$('pn').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.rel){const n=T[b.dataset.rel];REL=new Set(up(n));S=n;goTo(lca(n,US));if(innerWidth<=860)$('st').scrollIntoView({block:'start'})}else if(b.dataset.i)pick(T[b.dataset.i])};
// ---------- search ----------
let hs=[],hi=0;const q=$('q'),hits=$('hits');
const show=()=>{const v=q.value.trim().toLowerCase();if(!v){hits.hidden=true;return}const sc=n=>{const c=n.c.toLowerCase(),s=n.s.toLowerCase();return c.startsWith(v)?0:c.includes(' '+v)?1:s.startsWith(v)?2:c.includes(v)||s.includes(v)?3:9};hs=T.map(n=>[sc(n),n]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||a[1].c.length-b[1].c.length).slice(0,9).map(x=>x[1]);hi=0;
 hits.innerHTML=hs.length?hs.map((n,i)=>`<button type="button" data-i="${n.i}"${i?'':' class="on"'}>${n.c}<br><small>${n.s[0]==='='?'':n.s.replace(/ \(.*/,'')}</small></button>`).join(''):'<p class="m">Not in this selection. Try a larger group, such as “beetles”.</p>';hits.hidden=false};
const take=n=>{hits.hidden=true;q.value='';q.blur();pick(n)};
q.oninput=show;q.onfocus=show;q.onkeydown=e=>{if(e.key==='Escape')hits.hidden=true;if(e.key==='Enter'&&hs[hi]&&!hits.hidden)take(hs[hi]);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!hs.length)return;hi=(hi+(e.key==='ArrowDown'?1:hs.length-1))%hs.length;[...hits.children].forEach((b,i)=>b.classList.toggle('on',i===hi))}};
hits.onclick=e=>{const b=e.target.closest('button');if(b)take(T[b.dataset.i])};addEventListener('pointerdown',e=>{if(!e.target.closest('.find'))hits.hidden=true});
const size=()=>{const w=$('st').clientWidth,h=$('st').clientHeight;if(w===W&&h===H)return;const first=!W;W=w;H=h;AT=null;if(first)goTo(S,false);else{bound();later()}};
const open=()=>T.find(n=>n.id===location.hash.slice(1));
addEventListener('hashchange',()=>{const n=open();if(n&&n!==S)pick(n)});
S=open()||T[0];panel();size();new ResizeObserver(size).observe($('st'));document.fonts.ready.then(()=>{TW.clear();AT=null;later()});
