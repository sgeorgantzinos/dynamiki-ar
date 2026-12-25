// Μηχανή των εργαστηρίων: κάθε εργαστήριο δίνει ρυθμιστές (i), τιμές (v), σχήμα (d), διάγραμμα (g) και σχόλιο (s).
const LABS=[];const E=o=>LABS.push(o);
const C={navy:"#1B2F4A",blue:"#1F6FD1",red:"#C9211F",green:"#1C7F3D",amber:"#D98200",teal:"#0E8C84",mom:"#8E3FB8",mut:"#6c7d8f",st:"#B9CBDD",sd:"#7F97AF",wd:"#E3B98A",gr:"#8B6B4A"};
const {PI,sin,cos,tan,sqrt,abs,atan,atan2,asin,acos,exp,min,max,floor,round,hypot}=Math,G=9.81,rad=PI/180;
const gr=(v,n=1)=>{if(!isFinite(v))return"∞";const t=v.toFixed(n).replace(".",",");return +v.toFixed(n)===0?t.replace("-",""):t.replace("-","−")};
// ---- σχήματα (άξονας y προς τα κάτω, 640 × 360)
const L=(x1,y1,x2,y2,c=C.navy,w=2,d="")=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:""}/>`;
const R=(x,y,w,h,f=C.st,s=C.navy,r=2)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${max(w,0).toFixed(1)}" height="${max(h,0).toFixed(1)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="1.6"/>`;
const O=(x,y,r,f=C.st,s=C.navy)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${f}" stroke="${s}" stroke-width="1.6"/>`;
const T=(x,y,t,c=C.navy,a="middle",z=16)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${c}" style="font-size:calc(${z}px*var(--z,1))" text-anchor="${a}" paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round">${t}</text>`;
const PL=(q,c=C.blue,w=2.4,d="",f="none")=>q.length?`<path d="M${q.map(a=>a[0].toFixed(1)+" "+a[1].toFixed(1)).join("L")}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"${d?` stroke-dasharray="${d}"`:""}/>`:"";
const A=(x,y,dx,dy,c=C.red,t="",w=3.4)=>{const l=hypot(dx,dy);if(l<5)return"";const u=dx/l,v=dy/l,h=min(11,l*.6),X=x+dx,Y=y+dy;return L(x,y,X-u*h*.8,Y-v*h*.8,c,w)+`<path d="M${X.toFixed(1)} ${Y.toFixed(1)}L${(X-u*h-v*h*.5).toFixed(1)} ${(Y-v*h+u*h*.5).toFixed(1)}L${(X-u*h+v*h*.5).toFixed(1)} ${(Y-v*h-u*h*.5).toFixed(1)}Z" fill="${c}"/>`+(t?T(X+u*16+(abs(u)<.5?12:0),Y+v*16+5,t,c,abs(u)<.5?"start":"middle"):"")};
const TR=(x,y,a,s)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(2)})">${s}</g>`;
const GR=(x1,x2,y)=>{let s=L(x1,y,x2,y,C.gr,2.4);for(let x=x1+6;x<x2;x+=12)s+=L(x,y,x-7,y+9,C.gr,1.1);return s};
const WL=(x,y1,y2,d=-1)=>{let s=L(x,y1,x,y2,C.gr,2.4);for(let y=y1+6;y<y2;y+=12)s+=L(x,y,x+9*d,y+7,C.gr,1.1);return s};
const SP=(x1,y1,x2,y2,n=7,b=9,c=C.green)=>{const l=hypot(x2-x1,y2-y1)||1,u=(x2-x1)/l,v=(y2-y1)/l,e=min(10,l*.12),q=[[x1,y1],[x1+u*e,y1+v*e]];for(let i=0;i<2*n;i++){const s=e+(l-2*e)*(i+.5)/(2*n),k=i%2?-b:b;q.push([x1+u*s-v*k,y1+v*s+u*k])}q.push([x2-u*e,y2-v*e],[x2,y2]);return PL(q,c,2.2)};
const DM=(x1,y1,x2,y2,b=9)=>{const l=hypot(x2-x1,y2-y1)||1,a=atan2(y2-y1,x2-x1)/rad;return TR(x1,y1,a,L(0,0,l*.35,0)+PL([[l*.65,-b],[l*.35,-b],[l*.35,b],[l*.65,b]],C.navy,2)+L(l*.52,-b+2,l*.52,b-2,C.navy,2.6)+L(l*.52,0,l,0))};
const DR=(x1,y1,x2,y2,t)=>A((x1+x2)/2,(y1+y2)/2,(x2-x1)/2,(y2-y1)/2,C.mut,"",1.5)+A((x1+x2)/2,(y1+y2)/2,(x1-x2)/2,(y1-y2)/2,C.mut,"",1.5)+T((x1+x2)/2+(abs(x2-x1)<4?10:0),(y1+y2)/2+(abs(x2-x1)<4?5:-7),t,C.mut,abs(x2-x1)<4?"start":"middle",15);
const CAR=(x,y,s=1,f=C.amber)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">`+PL([[-46,-12],[-46,-28],[-30,-32],[-18,-48],[16,-48],[30,-32],[46,-28],[46,-12],[-46,-12]],C.navy,1.8,"",f)+O(-28,-10,10,"#444")+O(28,-10,10,"#444")+O(-28,-10,4)+O(28,-10,4)+"</g>";
const MAN=(x,y,s=1,c=C.teal)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">`+L(-5,0,-3,-24,C.navy,6)+L(5,0,3,-24,C.navy,6)+R(-9,-54,18,32,c,C.navy,6)+O(0,-63,8,"#F0C7A0")+"</g>";
// ---- διάγραμμα 340 × 180
const nice=v=>{const p=10**floor(Math.log10(v)),q=v/p;return(q<1.5?1:q<3.5?2:q<7.5?5:10)*p};
const PT=(o)=>{const x0=46,x1=326,y0=22,y1=146,[a,b]=o.x,[c,e]=o.y,X=x=>x0+(x-a)/(b-a)*(x1-x0),Y=y=>y1-(min(max(y,c-.05*(e-c)),e+.05*(e-c))-c)/(e-c)*(y1-y0),S=(v,n)=>`<text x="${v[0]}" y="${v[1]}" font-size="12.5" fill="${C.mut}" text-anchor="${v[2]}">${n}</text>`;let s="";
 const f=v=>gr(v,abs(v)>=20||v===round(v)?0:abs(v)>=2?1:2);
 for(let i=0,d=nice((b-a)/6);;i++){const v=Math.ceil(a/d-1e-9)*d+i*d;if(v>b+1e-9*d)break;s+=L(X(v),y1,X(v),y1+4,C.mut,1.2)+S([X(v),y1+17,"middle"],f(v))}
 for(let i=0,d=nice((e-c)/4.5);;i++){const v=Math.ceil(c/d-1e-9)*d+i*d;if(v>e+1e-9*d)break;s+=L(x0-4,Y(v),x1,Y(v),"#dde5ec",1)+S([x0-7,Y(v)+4,"end"],f(v))}
 s+=L(x0,y1,x1,y1,C.mut,1.4)+L(x0,y0-4,x0,y1,C.mut,1.4)+S([x1,y1+31,"end"],o.xl)+S([x0-2,14,"start"],o.yl);
 (o.f||[]).forEach(([h,k=C.blue,w=2.4,d=""])=>{const q=[],N=o.n||240;for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=h(x);if(isFinite(y))q.push([X(x),Y(y)])}s+=PL(q,k,w,d)});
 (o.q||[]).forEach(([h,k=C.blue,w=2.4])=>s+=PL(h.map(z=>[X(z[0]),Y(z[1])]),k,w));
 (o.b||[]).forEach(([x,y,k=C.blue,w=8])=>s+=R(X(x)-w/2,min(Y(y),Y(max(c,0))),w,abs(Y(y)-Y(max(c,0))),k,k,0));
 (o.vl||[]).forEach(([x,t,k=C.mut])=>s+=L(X(x),y0,X(x),y1,k,1.4,"5 4")+(t?T(X(x),y0-6,t,k,"middle",12.5):""));
 (o.p||[]).forEach(([x,y,k=C.red])=>s+=O(X(x),Y(y),5,k,"#fff"));return s};
const rk=(f,y,h,n)=>{const ad=(a,b,k)=>a.map((v,i)=>v+b[i]*k),o=[y];for(let i=0;i<n;i++){const a=f(y,i*h),b=f(ad(y,a,h/2),i*h+h/2),c=f(ad(y,b,h/2),i*h+h/2),d=f(ad(y,c,h),i*h+h);y=y.map((v,j)=>v+h/6*(a[j]+2*b[j]+2*c[j]+d[j]));o.push(y)}return o};
const FFT=(re,im)=>{const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}for(let l=2;l<=n;l<<=1){const a=-2*PI/l;for(let k=0;k<l/2;k++){const c=cos(a*k),s=sin(a*k);for(let i=k;i<n;i+=l){const m=i+l/2,x=re[m]*c-im[m]*s,y=re[m]*s+im[m]*c;re[m]=re[i]-x;im[m]=im[i]-y;re[i]+=x;im[i]+=y}}}};
const memo=f=>{let k,v;return p=>{const j=JSON.stringify(p);if(j!==k){k=j;v=f(p)}return v}};
const def=o=>Object.fromEntries(o.i.map(z=>[z[0],z[5]]));
const csvn=v=>typeof v==="number"?(isFinite(v)?String(+v.toPrecision(6)):"inf"):'"'+String(v).replace(/"/g,'""').replace("−","-")+'"',sosef=(name,txt,type="text/csv")=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+txt],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2e3)};
if(typeof document!=="undefined")addEventListener("DOMContentLoaded",()=>{const K=+document.body.dataset.k;if(!K)return;const m=document.querySelector("main"),still=matchMedia("(prefers-reduced-motion: reduce)").matches,[H,Qs]=location.hash.slice(1).split("?"),url=new URLSearchParams(Qs||"");
 for(const o of LABS.filter(o=>o.c===K)){const s=document.createElement("section");s.id=o.id;const id=o.id,q=typeof EROT==="undefined"?null:EROT[id];
  s.innerHTML=`<div class="sk"><svg viewBox="0 0 640 360" role="img" aria-label="${o.t}"></svg>${o.an?'<div class="btns"><button type="button" class="pp">Παύση</button><button type="button" class="re">Από την αρχή</button></div>':""}</div><div><h2>${o.t}</h2><p class="ref">${o.r}</p>${q?`<div class="ask"><p><b>Πρώτα η πρόβλεψή σας.</b> ${q[0]}</p>${q[1].map((x,i)=>`<button type="button" data-i="${i}">${x}</button>`).join("")}<button type="button" class="skip">Χωρίς πρόβλεψη</button></div><div class="ver" aria-live="polite" hidden></div>`:""}<div class="bd">${o.i.map(z=>`<label for="${id}-${z[0]}">${z[1]} = <output></output></label><input type="range" id="${id}-${z[0]}" min="${z[2]}" max="${z[3]}" step="${z[4]}" value="${z[5]}">`).join("")}<div class="vals"></div><p class="say" aria-live="polite"></p>${o.g?'<svg class="pl" viewBox="0 0 340 180" role="img" aria-label="Διάγραμμα"></svg>':""}<div class="btns"><button type="button" class="kr">Καταγραφή μέτρησης</button><button type="button" class="li">Σύνδεσμος με αυτές τις τιμές</button></div><div class="tb"></div></div></div>`;m.append(s);
  const inp=[...s.querySelectorAll("input")],out=[...s.querySelectorAll("output")],[v1]=s.querySelectorAll("svg"),v2=s.querySelector(".pl"),V=s.querySelector(".vals"),S=s.querySelector(".say"),bd=s.querySelector(".bd"),ask=s.querySelector(".ask"),ver=s.querySelector(".ver");let p={},t=0,on=!still,last=0,vis=true;const rows=[];
  const open=()=>{if(ask){ask.hidden=true;bd.hidden=false}};
  if(q){bd.hidden=true;ask.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const i=b.dataset.i,ok=+i===q[2];open();ver.hidden=false;ver.className="ver "+(i==null?"":ok?"ok":"no");ver.innerHTML=(i==null?`<p>${q[0]}</p>`:`<p><b>${ok?"Σωστή πρόβλεψη.":"Το πείραμα θα σας εκπλήξει."}</b> Απαντήσατε: ${q[1][i]}.</p>`)+`<p><b>Δοκιμή.</b> ${q[3]}</p><details><summary>Εξήγηση</summary><p>${i==null||!ok?`<b>${q[1][q[2]]}.</b> `:""}${q[4]}</p></details>`;inp[0]?.focus({preventScroll:true})})}
  const rd=()=>inp.forEach((e,i)=>{const z=o.i[i];p[z[0]]=+e.value;out[i].textContent=z[8]?z[8][+e.value-z[2]]:gr(+e.value,z[7]||0)+(z[6]?(z[6]==="°"?"":" ")+z[6]:"")});
  const st=()=>{rd();V.innerHTML=o.v(p).map(z=>`<span>${z[0]}<br><b>${typeof z[1]==="string"?z[1]:gr(z[1],z[3]??1)+(z[2]?(z[2]==="°"?"":" ")+z[2]:"")}</b></span>`).join("");S.textContent=o.s(p);dr()};
  const dr=()=>{v1.innerHTML=o.d(p,t);if(v2)v2.innerHTML=o.g(p,t)};
  inp.forEach(e=>e.addEventListener("input",()=>{if(o.rs)t=0;st()}));
  if(H===id&&[...url.keys()].length){inp.forEach((e,i)=>{const v=url.get(o.i[i][0]);if(v!=null&&v!==""&&isFinite(+v))e.value=+v});open()}
  const hd=()=>[...o.i.map(z=>z[1]+(z[6]?" ("+z[6]+")":"")),...o.v(p).map(z=>z[0]+(z[2]?" ("+z[2]+")":""))],tb=s.querySelector(".tb");
  const show=()=>{tb.innerHTML=rows.length?`<div class="sc"><table><thead><tr><th>α/α</th>${hd().map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${i+1}</td>${r.map(c=>`<td>${typeof c==="number"?(isFinite(c)?String(+c.toPrecision(4)).replace(".",",").replace("-","−"):"∞"):c}</td>`).join("")}</tr>`).join("")}</tbody></table></div><div class="btns"><button type="button" class="cs">Αρχείο CSV</button><button type="button" class="kl">Καθαρισμός</button></div>`:""};
  s.querySelector(".kr").addEventListener("click",()=>{rows.push([...o.i.map(z=>z[8]?z[8][p[z[0]]-z[2]]:p[z[0]]),...o.v(p).map(z=>z[1])]);show()});
  tb.addEventListener("click",e=>{if(e.target.matches(".cs"))sosef(id+".csv",[hd().map(csvn).join(";"),...rows.map(r=>r.map(csvn).join(";"))].join("\r\n"));if(e.target.matches(".kl")){rows.length=0;show()}});
  s.querySelector(".li").addEventListener("click",async e=>{const u=location.href.split("#")[0]+"#"+id+"?"+o.i.map(z=>z[0]+"="+p[z[0]]).join("&"),b=e.currentTarget,x=b.textContent;history.replaceState(null,"",u);let ok=true;try{await navigator.clipboard.writeText(u)}catch{ok=false}b.textContent=ok?"Αντιγράφηκε":"Είναι στη γραμμή διεύθυνσης";setTimeout(()=>b.textContent=x,2200)});
  if(o.an){const b=s.querySelector(".pp");b.textContent=on?"Παύση":"Κίνηση";b.addEventListener("click",()=>{on=!on;b.textContent=on?"Παύση":"Κίνηση"});s.querySelector(".re").addEventListener("click",()=>{t=0;dr()});
   new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(s);const fr=n=>{if(on&&vis){t+=min(.05,(n-last)/1000);dr()}last=n;requestAnimationFrame(fr)};requestAnimationFrame(fr)}
  st();window["set_"+id]=(q,tt)=>{on=false;open();Object.entries(q||{}).forEach(([k,v])=>{s.querySelector(`#${id}-${k}`).value=v});t=tt??t;st()};
 }
 if(H)document.getElementById(H)?.scrollIntoView()});
if(typeof navigator!=="undefined"&&"serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js");
if(typeof module!=="undefined")module.exports={LABS,E};
