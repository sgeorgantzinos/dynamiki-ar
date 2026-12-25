// Δοκιμή της ανάλυσης με συνθετικά σήματα γνωστής απάντησης
const vm=require("vm"),fs=require("fs");const c=vm.createContext({console,module:{}});for(const f of["erg","org"])vm.runInContext(fs.readFileSync("lib/"+f+".js","utf8"),c,{filename:f});
vm.runInContext(`let bad=0,r=(()=>{let s=9;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296-.5}})();const ok=(n,v,x,t)=>{const o=Math.abs(v-x)<=t*Math.abs(x);if(!o)bad++;console.log(o?"ok":"ΛΑΘΟΣ",n,v,x)};
// πρόβολος 7,3 Hz, ζ 1,5 %, κινητό με κλίση και ανώμαλη δειγματοληψία, και με αντίθετα πρόσημα
for(const sg of [1,-1])for(const [f,z] of [[7.3,.015],[2.1,.04],[4.5,.008]]){const d=[],q=[.3,.2,Math.sqrt(1-.13)];for(let i=0;i<1200;i++){const t=i/60+r()*.004,u=t<1?0:3*exp(-z*2*PI*f*(t-1))*sin(2*PI*f*sqrt(1-z*z)*(t-1)),a=9.8+u;d.push([t,...q.map(k=>sg*(k*a+r()*.04)),0,0,0])}const {fs,o}=omal(d),k=katak(o),S=fasma(k.a,fs),A=aposv(k.a,fs,S.f);ok("f",S.f,f,.01);ok("ζ",A&&A.z,z,.06);ok("g",k.g,9.8,.01)}
{const d=[];for(let i=0;i<=1800;i++){const t=i/100,a=t<2?0:t<3.5?.8:t<11?0:t<12.5?-.8:0;d.push([t,.02*r(),r()*.02,-(9.8+a+.05)+r()*.03,0,0,0])}const e=anelk(omal(d).o);ok("ύψος",e.H,1.2*9,.02);ok("v",e.vm,1.2,.02)}
{const d=[];for(let i=0;i<1500;i++){const t=i/100,w=6*exp(-t/8);d.push([t,.7*w*w+r()*.1,.2+r()*.1,9.8,0,0,-w])}const k=kenr(omal(d).o);ok("ακτίνα",k.r,.7,.03)}
{const F=44100,x=new Array(F*4).fill(0).map(()=>r()*.01),T=[.5];let D=.6;for(let i=0;i<5;i++){T.push(T[T.length-1]+D);D*=.8}T.forEach((t,j)=>{for(let i=0;i<900;i++)x[Math.round(t*F)+i]+=.8*.8**j*exp(-i/150)*sin(i*.4)});const h=xtyp(x,F),q=anap(h.o);ok("πλήθος",h.o.length,6,0);ok("e",q.e,.8,.005);ok("h",q.h,9.81*.36/8,.005)}
console.log("λάθη",bad)`,c);
