// Lưu sổ ngay trong trình duyệt của máy này (localStorage). Không gửi dữ liệu đi đâu.
{
const KEY='so-suc-khoe-v1';
let S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const L=new Set(),fire=()=>L.forEach(f=>f());
const save=n=>{localStorage.setItem(KEY,JSON.stringify(n));S=n;fire()};
const snap=(k,v)=>({id:k.split('/').pop(),exists:v!==undefined,data:()=>v,metadata:{fromCache:false}});
const watch=f=>{L.add(f);f();return()=>L.delete(f)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const doc=k=>({id:k.split('/').pop(),
 async set(v){save({...S,[k]:v})},
 async update(v){if(!S[k])throw{code:'invalid_argument'};save({...S,[k]:{...S[k],...v}})},
 async delete(){const n={...S};delete n[k];save(n)},
 onSnapshot:f=>watch(()=>f(snap(k,S[k])))});
const col=(c,o,dir,n=1e9)=>({doc:i=>doc(c+'/'+(i||uid())),
 async add(v){const d=doc(c+'/'+uid());await d.set(v);return d},
 orderBy:(o,d)=>col(c,o,d,n),limit:m=>col(c,o,dir,m),
 onSnapshot:f=>watch(()=>{const key=d=>o?d.data()[o]:d.id;
  const ds=Object.keys(S).filter(k=>k.startsWith(c+'/')).map(k=>snap(k,S[k])).sort((a,b)=>(key(a)>key(b)?1:key(a)<key(b)?-1:0)*(dir==='desc'?-1:1));
  f({docs:ds.slice(0,n),metadata:{fromCache:false}})})});
window.claude={use:async n=>n==='db'?{doc,collection:c=>col(c)}:null};
const okKey=/^(readings|meds|ticks|config)\/[\w.-]+$/;
window.LOCAL={dump:()=>JSON.stringify(S),merge(t){const o=JSON.parse(t),n={...S};let c=0;
 for(const k in o)if(okKey.test(k)&&o[k]&&typeof o[k]==='object'&&!Array.isArray(o[k])){n[k]=o[k];c++}
 if(!c)throw Error('empty');save(n);return c}};
addEventListener('storage',e=>{if(e.key===KEY){try{S=JSON.parse(e.newValue)||{}}catch{}fire()}});
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
