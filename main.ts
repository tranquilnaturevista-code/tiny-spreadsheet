import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const F=c=>({e:c}),e=v=>v?.e!==undefined,fin=x=>isFinite(x)?x:F('#NUM!');
const DU=Date.UTC,D0=DU(1899,11,30);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){const t=[];let m,i=0;TK.lastIndex=0;
while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]==v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1]),p===q]}
if(x[4]){const w=x[4].toUpperCase();
if(!op('('))return['l',w=='TRUE'?true:w=='FALSE'?false:F('#NAME?')];
const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const a=cmp();i++;return a};
const un=()=>{let a=op('-')||op('+')?['u',t[i++][5],un()]:prim();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>v===+v?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:F('#VALUE!'))(NT.exec(v));
const T=v=>v===+v?String(+v.toPrecision(15)):typeof v=='string'?v:v===null?'':e(v)?v:v?'TRUE':'FALSE';
const Bo=v=>v===+v?v!=0:typeof v=='boolean'?v:e(v)?v:v===null?false:(u=>u=='TRUE'?true:u=='FALSE'?false:F('#VALUE!'))(v.toUpperCase());
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const bl=v=>v===+v?0:typeof v=='string'?'':false;
const Q=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const s=a.toLowerCase(),t=b.toLowerCase();return(s>t)-(s<t)}return(a>b)-(a<b)};
const st=(a,b)=>a!=null&&b!=null&&!e(a)&&!e(b)&&rk(a)==rk(b);
const B=(o,a,b)=>{
if(o=='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}
if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const r=Q(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o=='/')return y==0?F('#DIV/0!'):fin(x/y);
if(o!='^')return fin({'+':x+y,'-':x-y,'*':x*y}[o]);
if(x==0&&y==0)return F('#NUM!');if(x==0&&y<0)return F('#DIV/0!');
const p=x**y;return isNaN(p)?F('#NUM!'):fin(p)};
let M,C;
const R=v=>v===null?0:v??F('#VALUE!');
const val=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(C.has(x))return F('#CIRC!');return x.v??(x.v=R(ev(x.a)))};
const cells=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(val(c,r));return o};
const nums=a=>{const o=[];for(const n of a){if(n[0]=='g'){for(const v of cells(n)){if(e(v))return v;if(v===+v)o.push(v)}}else{const v=N(ev(n));if(e(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const W=v=>e(v)?v:Math.trunc(v);
const cnt=(a,l,h)=>a.length>=l&&a.length<=h;
function side(a,l){if(!cnt(a,1,2))return F('#VALUE!');const t=T(ev(a[0]));if(e(t))return t;const n=a.length==2?W(N(ev(a[1]))):1;if(e(n))return n;if(n<0)return F('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)}
function part(a,k){if(!cnt(a,1,1))return F('#VALUE!');let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return F('#NUM!');const g=new Date(D0+n*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]}
const sm=x=>x.reduce((s,y)=>s+y,0);
const FN={
SUM:a=>{const x=nums(a);return e(x)?x:fin(sm(x))},
AVERAGE:a=>{const x=nums(a);return e(x)?x:x.length?fin(sm(x)/x.length):F('#DIV/0!')},
MIN:a=>{const x=nums(a);return e(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return e(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){if(x[0]=='g'){for(const v of cells(x))if(v===+v)n++}else{const v=ev(x);if(v===+v)n++;else if(typeof v=='boolean'||typeof v=='string'&&!e(N(v)))n++}}return n},
IF:a=>{if(!cnt(a,2,3))return F('#VALUE!');const c=Bo(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return F('#VALUE!');const v=ev(a[0]);if(e(v))return v;if(v===null)return F('#N/A');const q=a[1];if(q[0]!='g')return F('#VALUE!');const c=W(N(ev(a[2])));if(e(c))return c;const p=a.length==4?Bo(ev(a[3])):true;if(e(p))return p;if(c<1)return F('#VALUE!');if(c>q[3]-q[1]+1)return F('#REF!');const k=look(v,cells([0,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return F('#N/A');return val(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cnt(a,2,3))return F('#VALUE!');const q=a[0];if(q[0]!='g')return F('#VALUE!');let r=W(N(ev(a[1])));if(e(r))return r;let c=1;if(a.length==3){c=W(N(ev(a[2])));if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return F('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return F('#REF!');return val(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cnt(a,2,3))return F('#VALUE!');const v=ev(a[0]);if(e(v))return v;if(v===null)return F('#N/A');const q=a[1];if(q[0]!='g')return F('#VALUE!');let t=1;if(a.length==3){t=W(N(ev(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return F('#N/A');const k=look(v,cells(q),t);return k<0?F('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){for(const v of x[0]=='g'?cells(x):[ev(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(!cnt(a,1,1))return F('#VALUE!');const t=T(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(!cnt(a,3,3))return F('#VALUE!');const p=[];for(const x of a){const v=W(N(ev(x)));if(e(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return F('#NUM!');const s=(DU(y,m-1,d)-D0)/864e5;return s<61||s>2958465?F('#NUM!'):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const ev=n=>{const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[5]?val(n[1],n[2]):F('#VALUE!');
if(k=='u'){if(n[1]=='+')return ev(n[2]);const x=N(ev(n[2]));return e(x)?x:-x||0}
if(k=='p'){const x=N(ev(n[1]));return e(x)?x:x/100}
if(k=='f'){const f=FN[n[1]];return f?f(n[2]):F('#NAME?')}
return B(n[1],ev(n[2]),ev(n[3]))};
const fmt=v=>v===+v?String(v||0):typeof v=='string'?JSON.stringify(v):e(v)?v.e:v?'TRUE':'FALSE';
function workbook(text){M=new Map();const Fs=[];
for(const line of text.split('\n')){if(!line)continue;
const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
if(s[0]=='='){x.f=1;x.a=parse(s.slice(1));Fs.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s&&s==+s?+s:s;
M.set(r*32+c,x)}
const D=new Map();
for(const f of Fs){const q=[];const w=n=>{const k=n[0];
if(k=='g')q.push(n);
else if(k=='b'){w(n[2]);w(n[3])}
else if(k=='u')w(n[2]);
else if(k=='p')w(n[1]);
else if(k=='f')for(const a of n[2])w(a)};
w(f.a);D.set(f,Fs.filter(g=>q.some(n=>g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])))}
C=new Set();
for(const f of Fs){const s=[...D.get(f)],v=new Set();while(s.length){const x=s.pop();if(x===f){C.add(f);break}if(!v.has(x)){v.add(x);s.push(...D.get(x))}}}
return Fs.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('')}
for(const d of f.readdirSync(I).sort()){const p=O+'/'+d;f.mkdirSync(p,{recursive:true});f.writeFileSync(p+'/values.txt',workbook(f.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
