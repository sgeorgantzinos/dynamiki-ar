// Εκτελεί Python μέσα στον browser (Pyodide). Τίποτα δεν φεύγει από τη συσκευή.
import {loadPyodide} from "./py/pyodide.mjs";
const say=(k,v)=>postMessage([k,v]);let py;
const ready=(async()=>{say("st","Κατεβαίνει η Python (μόνο την πρώτη φορά)…");py=await loadPyodide({indexURL:new URL("./py/",import.meta.url).href});say("up")})();ready.catch(e=>say("err","Η Python δεν φορτώθηκε: "+e.message));
onmessage=async e=>{try{await ready;const c=e.data;py.setStdout({batched:s=>say("out",s+"\n")});py.setStderr({batched:s=>say("out",s+"\n")});say("st","Φορτώνονται οι βιβλιοθήκες…");await py.loadPackagesFromImports(c,{messageCallback(){}});say("st","Τρέχει…");const t=performance.now(),g=py.toPy({__name__:"__main__"});await py.runPythonAsync(c,{globals:g});g.destroy();say("end",(performance.now()-t)/1000)}
 catch(x){const m=String(x.message||x);const i=m.lastIndexOf('File "<exec>"');say("err",i>=0?m.slice(i).replace('File "<exec>", ',"").trim():m)}};
