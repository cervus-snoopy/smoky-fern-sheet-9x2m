import f from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',Q=e.MAKEFUN_OUTPUT_DIR??'/output';
const[V,D,R,A,J,C,M]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'].map(e=>({e}));
const X=e=>{throw e};
const F=x=>isFinite(x)?x:X(J);
const W=v=>v&&v.pop?X(V):v;
const N=v=>{v=W(v);if(v===+v)return v;if(v==null)return 0;if(v===!!v)return v?1:0;const m=/^\s*([+-]?(?:\d*\.?\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:X(V)};
const T=v=>{v=W(v);return v?.charAt?v:v==null?'':v===!!v?v?'TRUE':'FALSE':v.toPrecision(15)/1+''};
const B=v=>{v=W(v);if(v===!!v)return v;if(v==null)return false;if(v===+v)return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??X(V)};
const K=v=>v===+v?0:v?.charAt?1:2;
const Z=v=>v===+v?0:v?.charAt?'':false;
const Y=(a,b)=>{a=W(a);b=W(b);a??=Z(b);b??=Z(a);const x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const PW=(x,y)=>{x=N(x);y=N(y);if(!x)return y?y<0?X(D):0:X(J);const p=x**y;return p!=p?X(J):F(p)};
const DV=(x,y)=>{x=N(x);y=N(y);return y?F(x/y):X(D)};
const NU=a=>{const o=[];for(const x of a){const v=x();if(v?.pop){for(const w of v.flat()){if(w&&w.e)X(w);if(w===+w)o.push(w)}}else o.push(N(v))}return o};
const LK=(v,l,t)=>{let f=-1;const w=K(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x&&x.e||K(x)!=w)continue;const o=Y(x,v);if(!t){if(!o)return k}else if(t<0?o>=0:o<=0)f=k;else break}return f};
const WN=x=>Math.trunc(N(x()));
const SM=x=>{let s=0;for(const n of x)s+=n;return s};
const EX=(a,h)=>{const x=NU(a);let m=x[0]??0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const SD=(a,l)=>{const t=T(a[0]());const n=a[1]?WN(a[1]):1;if(n<0)X(V);return l?t.slice(0,n):n?t.slice(-n):''};
const PT=(a,k)=>{const n=Math.floor(N(a[0]()));if(n<61||n>2958465)X(J);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const RQ=t=>{let q;try{q=t()}catch(e){X(V)}return q&&q.pop?q:X(V)};
const RV=w=>w?.e?X(w):w;
const RG=(A,B,C,D)=>{let s='[';for(let r=B;r<=D;r++){s+='[';for(let c=A;c<=C;c++)s+=`G(${c},${r},1),`;s+='],'}return s+']'};
const U={__proto__:null,
SUM(a){return F(SM(NU(a)))},
AVERAGE(a){const x=NU(a);return x.length?F(SM(x)/x.length):X(D)},
MIN(a){return EX(a,0)},
MAX(a){return EX(a,1)},
COUNT(a){let n=0;for(const x of a){const v=x();if(v?.pop){for(const w of v.flat())if(w===+w)n++}else if(v===+v||v===!!v)n++;else if(v?.charAt){try{N(v);n++}catch{}}}return n},
IF(a){const c=B(a[0]());return c?W(a[1]()):a[2]?W(a[2]()):false},
VLOOKUP(a){const v=W(a[0]());if(v==null)X(A);const q=RQ(a[1]);const c=WN(a[2]);const p=a[3]?B(a[3]()):true;if(c<1)X(V);if(c>q[0].length)X(R);const k=LK(v,q.map(r=>r[0]),p?1:0);if(k<0)X(A);return RV(q[k][c-1])},
INDEX(a){const q=RQ(a[0]);let r=WN(a[1]);let c=1;if(a[2])c=WN(a[2]);else if(q.length==1&&q[0].length>1){c=r;r=1}if(r<1||c<1)X(V);if(r>q.length||c>q[0].length)X(R);return RV(q[r-1][c-1])},
MATCH(a){const v=W(a[0]());if(v==null)X(A);const q=RQ(a[1]);let t=1;if(a[2])t=Math.sign(WN(a[2]));if(q.length>1&&q[0].length>1)X(A);const k=LK(v,q.flat(),t);return k<0?X(A):k+1},
CONCAT(a){let s='';for(const x of a){const v=x();if(v?.pop){for(const w of v.flat()){if(w&&w.e)X(w);s+=T(w)}}else s+=T(v)}return s},
LEFT(a){return SD(a,1)},
RIGHT(a){return SD(a,0)},
LEN(a){return T(a[0]()).length},
DATE(a){const y=WN(a[0]),m=WN(a[1]),d=WN(a[2]);if(y<1900||y>9999)X(J);const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)X(J);return s},
YEAR(a){return PT(a,0)},
MONTH(a){return PT(a,1)},
DAY(a){return PT(a,2)}};
let L,S;
const G=(c,r,k)=>{const x=L.get(r<<5|c);if(!x)return null;let v=x.v;if(v==null){if(x.s)v=x.v=C;else if(S.has(x))v=C;else{S.add(x);try{v=x.f()}catch(e){v=e?.e?e:V}S.delete(x);x.v=v??=0}}return k||!v?.e?v:X(v)};
const RE=/([\d.]+(?:[eE][+-]?\d+)?)|"([^"]*)"|\$?([A-P])\$?(\d+)|([A-Za-z_][A-Za-z0-9_.]*)|([<>]=|<>|[-+*/^%&=(),:<>])/g;
const PS=(s,u,w)=>{let t,SL=0;RE.lastIndex=0;const nx=()=>t=RE.exec(s);nx();
const r=()=>{const a=t;if(!a)return'X(M)';if(a[1]){nx();return a[1]}if(a[2]!==undefined){nx();return JSON.stringify(a[2])}if(a[3]){const A=a[3].charCodeAt(0)-64,B=+a[4];nx();if(t&&t[6]==':'){nx();if(t&&t[3]){const C=t[3].charCodeAt(0)-64,D=+t[4];nx();if(u>=A&&u<=C&&w>=B&&w<=D)SL=1;return RG(A,B,C,D)}throw 0}if(u==A&&w==B)SL=1;return`G(${A},${B})`}if(a[5]){const o=a[5].toUpperCase();nx();if(o=='TRUE'||o=='FALSE')return o.toLowerCase();if(U[o]){if(t&&t[6]=='('){nx();let g=[];for(;t&&t[6]!=')';){g.push(`()=>${f()}`);if(t&&t[6]==',')nx();else if(t&&t[6]!=')')throw 0}if(t)nx();else throw 0;return`U.${o}([${g}])`}return'X(M)'}return'X(M)'}if(a[6]=='('){nx();const c=f();if(t&&t[6]==')'){nx();return c}throw 0}return'X(M)'};
const q=()=>{if(t&&t[6]=='-'){nx();return`(-N(${q()})||0)`}if(t&&t[6]=='+'){nx();return q()}let a=r();while(t&&t[6]=='%'){nx();a=`N(${a})/100`}return a};
const pw=()=>{let a=q();while(t&&t[6]=='^'){nx();a=`PW(${a},${q()})`}return a};
const c=()=>{let a=pw();while(t&&t[6]&&'*/'.includes(t[6])){const o=t[6];nx();a=o=='*'?`F(N(${a})*N(${pw()}))`:`DV(${a},${pw()})`}return a};
const d=()=>{let a=c();while(t&&t[6]&&'+-'.includes(t[6])){const o=t[6];nx();a=`F(N(${a})${o}N(${c()}))`}return a};
const e=()=>{let a=d();while(t&&t[6]=='&'){nx();a=`T(${a})+T(${d()})`}return a};
const f=()=>{let a=e();while(t&&t[6]&&['=','<>','<','>','<=','>='].includes(t[6])){const o=t[6];nx();a=`Y(${a},${e()})${o=='='?'==':o=='<>'?'!=':o}0`}return a};
let out;try{out=eval(`(function(){return W(${f()})})`)}catch(err){out=()=>X(V)}
if(SL)return{s:1,f:()=>X(C)};
return{s:0,f:out}};
const FM=v=>v&&v.e?v.e:v===!!v?v?'TRUE':'FALSE':v?.charAt?'"'+v+'"':v==null?'0':v+'';
const H=(d,o)=>{L=new Map;S=new Set;let g=[];for(const n of d.split('\n').filter(Boolean)){const[R,s]=n.split('\t'),c=R.charCodeAt(0)-64,r=+R.slice(1),z={};if(s[0]=='='){const p=PS(s.slice(1),c,r);z.s=p.s;z.f=p.f;g.push([c,r,R])}else if(s[0]=="'")z.v=s.slice(1);else if(s==+s)z.v=+s;else if(s=='TRUE'||s=='FALSE')z.v=s=='TRUE';else z.v=s;L.set(r<<5|c,z)}let t='';for(const q of g)t+=q[2]+'\t'+FM(G(q[0],q[1],1))+'\n';f.writeFileSync(o+'/values.txt',t)};
for(const n of f.readdirSync(I)){const s=Q+'/'+n;f.mkdirSync(s,{recursive:!0});H(f.readFileSync(I+'/'+n+'/workbook.txt','utf8'),s)}
