const vm=require("vm"),fs=require("fs");const c=vm.createContext({console,module:{}});for(const f of["erg","l1","l2","l3","l4"])vm.runInContext(fs.readFileSync("lib/"+f+".js","utf8"),c,{filename:f});
const L=vm.runInContext("LABS",c),D=vm.runInContext("def",c);let bad=0,n=0;const G=9.81;
const by=Object.fromEntries(L.map(o=>[o.id,o]));
// δομικός έλεγχος: κάθε ρυθμιστής σε κάθε άκρο, χωρίς NaN/undefined
for(const o of L){const base=D(o);const P=[base];for(const z of o.i)for(const v of [z[2],z[3],z[2]+Math.round((z[3]-z[2])/z[4]*.37)*z[4]])P.push({...base,[z[0]]:v});P.push(Object.fromEntries(o.i.map(z=>[z[0],z[2]])),Object.fromEntries(o.i.map(z=>[z[0],z[3]])));
 for(const p of P)for(const t of [0,1.3,7.7]){n++;let s;try{s=o.d(p,t)+(o.g?o.g(p,t):"")+o.s(p)+o.v(p).map(z=>z[1]).join()}catch(e){bad++;console.log("EXC",o.id,p,e.message);break}if(/NaN|undefined|Infinity[^,]*"/.test(s)){bad++;console.log("NaN",o.id,JSON.stringify(p),t,(s.match(/.{40}(NaN|undefined|Infinity).{20}/)||[])[0]);break}}}
// αριθμητικός έλεγχος με ανεξάρτητες τιμές
const V=(id,p,i,x,tol=.01)=>{n++;const o=by[id],v=o.v({...D(o),...p})[i][1];if(!(Math.abs(v-x)<=tol*Math.abs(x)+1e-9)){bad++;console.log("ΤΙΜΗ",id,i,v,x)}};
V("geranos",{a:1.5},0,8.69);V("zygaria",{m:70,a:1.2},0,771);V("syrmos",{},0,1000/(80/3.6)+80/3.6);V("syrmos",{s:300,v:120},0,2*Math.sqrt(300));V("polyspasto",{},1,600*G/4/1000);
V("voli",{v:15,f:40,h:20},0,37.1);V("voli",{v:15,f:40,h:20},1,24.7);V("voli",{v:15,f:40,h:20},2,3.23);V("strofi",{},0,(60/3.6)**2/80);
V("epiklisi",{},1,46.3);V("epiklisi",{},2,111);V("epiklisi",{u:.1},2,61);V("trochalia",{A:4,B:6,M:0},0,1.962);V("trochalia",{A:4,B:6,M:0},1,47.1);
{const m=75,k=120,l=15,H=by.sxoini.v({m,k,l})[0][1];n++;if(Math.abs(m*G*H-.5*k*(H-l)**2)>1){bad++;console.log("ενέργεια σχοινιού")}}
V("krousi",{},0,2.4);V("krousi",{},1,5.4);V("krousi",{},2,16.2);V("anapidiseis",{},1,Math.sqrt(3/G)*9);
{let r=.04,l=.14,w=3000*Math.PI/30;V("strofalos",{},2,r*w*w*(1+r/l),.003)}
V("anatropi",{P:300,h:.5,u:.3},0,300/80-.3*G);V("keklimeno",{s:1},0,G*Math.sin(20*Math.PI/180)/1.5);V("keklimeno",{s:3,u:.1},0,G*(Math.sin(.349066)-.1*Math.cos(.349066)));
V("sfondylos",{},0,.5*20*(10*Math.PI)**2/1000);V("ravdos",{f:2},0,Math.sqrt(3*G/2*Math.cos(2*Math.PI/180)));V("gyroskopio",{},0,G*.1/(.0025*50*Math.PI));
V("watt",{},0,Math.acos(G/.3/64)*180/Math.PI);V("gerano",{l:4,t:4},1,2*(1.5/4)/G*Math.abs(Math.sin(Math.sqrt(G/4)*2))*180/Math.PI);
V("elatiria",{},1,Math.sqrt(100)/2/Math.PI);V("eleftheri",{},1,.1);V("eleftheri",{},3,100*Math.exp(-.2*Math.PI/Math.sqrt(.99)));
V("ekkremes",{f:90},2,18.03,.002);V("ekkremes",{f:30},2,1.741,.002);V("syntonismos",{r:.875,z:.04},0,15.3/3.75);V("syntonismos",{r:.875,z:.04},1,16.6);V("monosi",{},0,Math.sqrt(1962)/2/Math.PI);
V("palmos",{s:1,u:1},0,2);V("palmos",{s:0,u:.05},0,.1996,.01);V("palmos",{s:0,u:.8},0,1.768,.006);V("fourier",{s:0,n:39},1,1.179,.01);
V("idiomorfes",{},0,Math.sqrt(50));V("aporrofitis",{m:.05,f:1/1.05,z:.134},0,Math.sqrt(41),.02);V("ktirio",{},0,.499,.003);V("ktirio",{},2,91.4,.002);V("ktirio",{j:2},2,7.5,.01);
V("seismos",{},0,.72);V("seismos",{T:.8},0,.45);V("seismos",{T:.8},2,71.6);V("xordi",{},1,Math.sqrt(182500)/1.3);V("dokos",{s:0,l:.25,h:1},0,13.4);V("dokos",{s:1,l:4,h:200},0,Math.PI/2/16*Math.sqrt(210e9/7850)*.2/Math.sqrt(12));
V("vima",{s:0,h:.1},1,Math.pow(1.01,314),.12);V("plegma",{n:1},0,10.27,.003);V("plegma",{n:1},1,-9.97,.003);
V("zygostathmisi",{m:12,f:320},0,0,1);V("zygostathmisi",{},1,.012*.2*(800*Math.PI/30)**2);V("krisimi",{n:2400},1,10);V("krisimi",{n:4800},1,4/3,.01);
V("deigmata",{},0,5);V("deigmata",{f:120,s:50},0,20);V("kyklos",{},0,2.009,.005);V("kyklos",{},1,6.663,.003);V("kyklos",{m:5},1,11.612,.004);
V("troxaio",{},2,90.4);V("troxaio",{},1,18.87*3.6);
console.log("εργαστήρια",L.length,"έλεγχοι",n,"λάθη",bad);
