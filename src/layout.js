// Spreads the whole tree over one flat map. The way to us runs along a wide S; every other branch fans out beside it, then they push each other apart.
module.exports=T=>{const N=T.length,ch=T.map(()=>[]);T.forEach((n,i)=>n.p>=0&&ch[n.p].push(i));
 const lv=Array(N).fill(0);for(let i=N-1;i>=0;i--){if(!ch[i].length)lv[i]=1;if(T[i].p>=0)lv[T[i].p]+=lv[i]}
 const x=Array(N).fill(0),y=Array(N).fill(0),line=[];for(let i=T.findIndex(n=>n.s==='Homo sapiens');i>=0;i=T[i].p)line.unshift(i);const on=new Set(line);
 const A=1500,H=2350,at=t=>[-A*Math.cos(3*Math.PI*t),H*(.5-t)],P=[];let L=0;for(let i=0;i<=3000;i++){const p=at(i/3000);if(i)L+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]);P.push([...p,L])}
 // room along the line grows with what branches off there
 const side=i=>ch[i].filter(c=>!on.has(c)).reduce((s,c)=>s+lv[c],0),w=line.map((i,k)=>k?.8+.42*Math.sqrt(side(i))+.42*Math.sqrt(side(line[k-1])):0),tot=w.reduce((a,b)=>a+b,0);let s=0,load=[0,0];
 const step=78,fan=(i,cx,cy,a0,a1,d)=>{const m=(a0+a1)/2;x[i]=cx+Math.cos(m)*d*step;y[i]=cy+Math.sin(m)*d*step;const k=ch[i].slice().sort((a,b)=>lv[b]-lv[a]),o=[];k.forEach((c,j)=>j%2?o.push(c):o.unshift(c));let t=a0;for(const c of o){const q=(a1-a0)*lv[c]/lv[i];fan(c,cx,cy,t,t+q,d+1);t+=q}};
 line.forEach((i,k)=>{s+=w[k];const u=P.findIndex(p=>p[2]>=L*s/tot-1e-6),p=P[u<0?3000:u],b=P[Math.min(3000,(u<0?3000:u)+1)],a=P[Math.max(0,(u<0?3000:u)-1)],dir=Math.atan2(b[1]-a[1],b[0]-a[0]);x[i]=p[0];y[i]=p[1];
  const by=[[],[]];load=load.map(v=>v*.72);for(const c of ch[i].filter(c=>!on.has(c)).sort((a,b)=>lv[b]-lv[a])){const h=load[0]<=load[1]?0:1;load[h]+=Math.sqrt(lv[c]);by[h].push(c)}
  by.forEach((g,h)=>{const n=dir+(h?1:-1)*Math.PI/2,z=g.reduce((s,c)=>s+Math.sqrt(lv[c]),0),W=Math.min(2.6,.5+z*.32);let t=n-W/2;for(const c of g){const q=W*Math.sqrt(lv[c])/z;fan(c,x[i],y[i],t,t+q,1);t+=q}})});
 // points between our steps also push, so no branch settles across the line
 const X=[],Y=[];for(let k=1;k<line.length;k++)for(const f of[.33,.67]){X.push(x[line[k-1]]*(1-f)+x[line[k]]*f);Y.push(y[line[k-1]]*(1-f)+y[line[k]]*f)}
 const o=(a,b,p)=>Math.sign((x[b]-x[a])*(y[p]-y[a])-(y[b]-y[a])*(x[p]-x[a])),E=T.map((n,i)=>[n.p,i]).slice(1),meet=(e,f)=>{const[a,b]=e,[u,v]=f;return!(a===u||a===v||b===u||b===v)&&o(a,b,u)!==o(a,b,v)&&o(u,v,a)!==o(u,v,b)};
 const of=i=>{let c=0;for(const j of[i,...ch[i]])if(j)for(const f of E)if(meet(E[j-1],f))c++;return c},cross=()=>{let c=0;E.forEach((e,i)=>{for(let j=0;j<i;j++)if(meet(e,E[j]))c++});return c};
 const c0=cross(),len=i=>52+15*Math.sqrt(lv[i]),IT=420;
 for(let it=0;it<IT;it++){const cool=1-it/IT,fx=Array(N).fill(0),fy=Array(N).fill(0),push=(i,dx,dy,q)=>{const d2=dx*dx+dy*dy+1,d=Math.sqrt(d2);if(d>420)return;const f=q/(d*(1+d/90));fx[i]+=dx/d*f;fy[i]+=dy/d*f};
  for(let i=0;i<N;i++)if(!on.has(i)){for(let j=0;j<N;j++)if(j!==i)push(i,x[i]-x[j],(y[i]-y[j])*1.25,300);for(let j=0;j<X.length;j++)push(i,x[i]-X[j],y[i]-Y[j],260);
   for(const j of[T[i].p,...ch[i]]){const dx=x[i]-x[j],dy=y[i]-y[j],d=Math.hypot(dx,dy)||1,f=(d-len(j===T[i].p?i:j))*.1;fx[i]-=dx/d*f;fy[i]-=dy/d*f}}
  for(let i=1;i<N;i++)if(!on.has(i)){const m=Math.hypot(fx[i],fy[i]),q=Math.min(m,9*cool+.4)/(m||1),a=x[i],b=y[i],was=of(i);x[i]+=fx[i]*q;y[i]+=fy[i]*q;if(of(i)>was){x[i]=a;y[i]=b}}} // never step into a crossing
 let near=1e9;for(let i=0;i<N;i++)for(let j=0;j<i;j++)near=Math.min(near,Math.hypot(x[i]-x[j],y[i]-y[j]));
 T.forEach((n,i)=>{n.u=Math.round(x[i]);n.v=Math.round(y[i])});
 return{crossings:[c0,cross()],closest:Math.round(near),size:[Math.round(Math.max(...x)-Math.min(...x)),Math.round(Math.max(...y)-Math.min(...y))]}};
