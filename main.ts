import f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
ER=c=>({e:c}),isE=v=>v&&v.e,
Y=ER('#VALUE!'),A=ER('#N/A'),H=ER('#REF!'),U=ER('#NUM!'),J=ER('#DIV/0!'),K=ER('#NAME?'),L=ER('#CIRC!'),
EP=Date.UTC(1899,11,30),NT=/^\s*([+-]?(\d+\.?\d*|\.\d+))\s*(%?)\s*$/,
N=v=>typeof v=='number'?v:v==null?0:v.e?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[3]?100:1):Y)(NT.exec(v)),
T=v=>typeof v=='string'?v:v==null?'':v.e?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15)),
B=v=>typeof v=='boolean'?v:v==null?false:v.e?v:typeof v=='number'?v!=0:{TRUE:true,FALSE:false}[v.toUpperCase()]??Y,
R=v=>typeof v=='number'?0:typeof v=='string'?1:2,
S=v=>typeof v=='number'?0:typeof v=='string'?'':false,
Z=(a,b)=>{if(a==null)a=S(b);if(b==null)b=S(a);const x=R(a),y=R(b);if(x!=y)return x>y?1:-1;if(x==1){const s=a.toLowerCase(),t=b.toLowerCase();return(s>t)-(s<t)}return(a>b)-(a<b)},
F=x=>isFinite(x)?x:U,
W=v=>v.e?v:Math.trunc(v),
h=(a,x,y)=>a.length<x||a.length>y,
cc=s=>[s.charCodeAt(0)&31,+s.slice(1)],
TK=/ *(?:(\d+\.?\d*)|("[^"]*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
fmt=v=>isE(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v,
parse=src=>{src=src.replaceAll('$','');const ts=[];for(let m;(m=TK.exec(src));)ts.push(m);let i=0;
const op=v=>ts[i]?.[5]==v,
bin=(x,o)=>()=>{let a=x();while(o.includes(ts[i]?.[5]))a=[ts[i++][5],a,x()];return a},
prim=()=>{const t=ts[i++];if('+-'.includes(t[5]))return[t[5]+'u',prim()];if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1)];
if(t[3]){const p=t[3].split(':'),a=cc(p[0]),b=cc(p[1]||p[0]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const A=[];while(!op(')')&&A.push(cmp())&&op(','))i++;i++;return['f',w,A]}return['l',{TRUE:true,FALSE:false}[w]??K]}
const e=cmp();i++;return e},
pc=()=>{let a=prim();for(;op('%');i++)a=['p',a];return a},
cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<><><=>=');
return cmp()},
wb=t=>{const M={},o=[];
for(const l of t.split('\n'))if(l){const[r,s]=l.split('\t'),c=r.charCodeAt(0)&31,w=+r.slice(1),x={c,r:w,ref:r};
if(s[0]=='='){x.a=parse(s.slice(1));o.push(x)}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M[w*32+c]=x}
const wk=(n,f)=>{if(n[0]=='g')f(n);else for(const x of n)x.pop&&wk(x,f)};
for(const f of o){const d=new Set();wk(f.a,([,a,b,c,e])=>{o.forEach(g=>g.c>=a&&g.c<=c&&g.r>=b&&g.r<=e&&d.add(g))});f.d=[...d]}
for(const f of o){const q=[...f.d];while(q.length){const x=q.pop();x==f?f.cir=1:x.m==f||(x.m=f,q.push(...x.d))}}
const val=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(x.cir)return L;return x.v??(x.v=ev(x.a)??0)},
Q=n=>n[0]=='g'?n.slice(1):null,
cells=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;)o.push(val(x++,r));return o},
nums=a=>{const o=[];for(const n of a){const q=Q(n);for(const v of q?cells(q):[N(ev(n))]){if(isE(v))return v;typeof v=='number'&&o.push(v)}}return o},
look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x.e||R(x)!=R(v))continue;const z=Z(x,v);if(!t&&!z)return k;if(t){if(t>0?z<=0:z>=0)f=k;else break}}return f},
G=(a,i)=>W(N(ev(a[i]))),
side=(a,l)=>{if(h(a,1,2))return Y;const t=T(ev(a[0]));if(isE(t))return t;const n=a[1]?G(a,1):1;if(isE(n))return n;if(n<0)return Y;return l?t.slice(0,n):n?t.slice(-n):''},
part=(a,k)=>{if(h(a,1,1))return Y;let n=N(ev(a[0]));if(isE(n))return n;n|=0;if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)},
FN={
SUM:a=>{const x=nums(a);return isE(x)?x:F(x.reduce((a,b)=>a+b,0))},
AVERAGE:a=>{const x=nums(a);return isE(x)?x:x.length?F(x.reduce((a,b)=>a+b,0)/x.length):J},
MIN:a=>{const x=nums(a);return isE(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return isE(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of cells(q))typeof v=='number'&&n++}else{const v=ev(x);n+=v===+v||typeof v=='boolean'||typeof v=='string'&&!isE(N(v))?1:0}}return n},
IF:a=>{if(h(a,2,3))return Y;const c=B(ev(a[0]));return isE(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(h(a,3,4))return Y;const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=Q(a[1]);if(!q)return Y;const c=G(a,2);if(isE(c))return c;const p=a[3]?B(ev(a[3])):true;if(isE(p))return p;if(c<1)return Y;if(c>q[2]-q[0]+1)return H;const k=look(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:val(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(h(a,2,3))return Y;const q=Q(a[0]);if(!q)return Y;let r=G(a,1);if(isE(r))return r;let c=1;if(a[2]){c=G(a,2);if(isE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return Y;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return H;return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(h(a,2,3))return Y;const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=Q(a[1]);if(!q)return Y;let t=1;if(a[2]){t=G(a,2);if(isE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=look(v,cells(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?cells(q):[ev(n)]){const t=T(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(h(a,1,1))return Y;const t=T(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(h(a,3,3))return Y;const p=[0,1,2].map(i=>G(a,i)),e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:U},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)},
ev=n=>{const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[1]==n[3]&&n[2]==n[4]?val(n[1],n[2]):Y;
if(k=='+u')return ev(n[1]);
if(k=='-u'||k=='p'){const x=N(ev(n[1]));return isE(x)?x:k<'p'?-x||0:x/100}
if(k=='f')return(FN[n[1]]||(()=>K))(n[2]);
if(k=='&'){const a=T(ev(n[1]));if(isE(a))return a;const b=T(ev(n[2]));return isE(b)?b:a+b}
if(k>='<'&&k<='>='){const a=ev(n[1]);if(isE(a))return a;const b=ev(n[2]);if(isE(b))return b;const z=Z(a,b);return{'=':z==0,'<>':z!=0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[k]}
const a=N(ev(n[1]));if(isE(a))return a;const b=N(ev(n[2]));if(isE(b))return b;
if(k=='/'&&b==0)return J;if(k!='^')return F(k=='+'?a+b:k=='-'?a-b:k=='*'?a*b:a/b);
if(a==0)return b==0?U:b<0?J:0;const p=a**b;return p!=p?U:F(p)};
return o.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('')};
f.readdirSync(I).forEach(id=>{const p=O+'/'+id;f.mkdirSync(p,{recursive:!0});f.writeFileSync(p+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))})
