// Checks src/tree.txt against the Open Tree of Life: every name exists, every child sits inside its parent, writes src/ott.json (id, species count)
import fs from 'fs';
const L=fs.readFileSync('src/tree.txt','utf8').split('\n').filter(Boolean),N=[],st=[];
for(const l of L){const d=l.match(/^ */)[0].length,[s,c,f='']=l.trim().split('|');if(d>st.length)throw Error('indent: '+l);st.length=d;const n={s,c,f,d,p:st[d-1]??-1,i:N.length};N.push(n);st.push(n.i)}
const dup=N.map(n=>n.s).filter((s,i,a)=>a.indexOf(s)!==i);console.log('groups',N.length,'depth',Math.max(...N.map(n=>n.d)),'duplicates',dup,'single-child',N.filter(n=>N.filter(m=>m.p===n.i).length===1).map(n=>n.s).join(', '));
const post=async(p,b)=>{for(let i=0;i<3;i++)try{const r=await fetch('https://api.opentreeoflife.org/v3/'+p,{method:'POST',headers:{'content-type':'application/json','user-agent':'research-script'},body:JSON.stringify(b),signal:AbortSignal.timeout(25000)});return await r.json()}catch(e){if(i==2)return{err:e.message}}};
const real=N.filter(n=>!n.s.startsWith('=')),clean=s=>s.replace(/ \(.*/,'');
const batches=[];for(let i=0;i<real.length;i+=100)batches.push(real.slice(i,i+100));
const got={};await Promise.all(batches.map(async b=>{const r=await post('tnrs/match_names',{names:b.map(n=>clean(n.s)),do_approximate_matching:false,include_suppressed:true});for(const x of r.results||[])got[x.name]=x.matches.map(m=>m.taxon)}));
const info=async id=>{const r=await post('taxonomy/taxon_info',{ott_id:id,include_lineage:true});return[(r.lineage||[]).map(t=>t.ott_id),(r.lineage||[]).map(t=>t.name)]};
// several taxa can share a name: keep the one that sits inside the parent group
let q=0;await Promise.all(Array.from({length:8},async()=>{while(q<real.length){const n=real[q++],c=got[clean(n.s)]||[];n.c=[];for(const t of c.slice(0,5)){const[l,w]=await info(t.ott_id);n.c.push({...t,l,w})}}}));
for(const n of real){let a=N[n.p];while(a&&!a.t)a=N[a.p];n.t=n.c.find(t=>t.unique_name===n.s)||n.c.find(t=>a&&t.l.includes(a.t.ott_id))||n.c[0];if(!n.t)console.log('NO MATCH',n.s);else{n.lin=n.t.l;if(a&&!n.lin.includes(a.t.ott_id))console.log('NOT INSIDE',n.s,'<',a.s,'| real:',n.t.w.slice(0,5).join(' < '))}}
const todo=real.filter(n=>n.t);let k=0;await Promise.all(Array.from({length:8},async()=>{while(k<todo.length){const n=todo[k++];const s=await post('tree_of_life/node_info',{ott_id:n.t.ott_id});n.sp=s.num_tips||0}}));
fs.writeFileSync('src/ott.json',JSON.stringify(Object.fromEntries(todo.map(n=>[n.s,[n.t.ott_id,n.sp]]))));console.log('saved',todo.length,'no count',todo.filter(n=>!n.sp).map(n=>n.s).join(', '));
