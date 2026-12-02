import{readFileSync as R,readdirSync as D,mkdirSync as M,writeFileSync as W}from"node:fs";
const E=e=>({e}),iE=v=>v&&typeof v=="object",H=v=>{if(iE(v))throw v;return v},K=(c,r)=>c*1e3+r,F=Math.floor,EV=E("#VALUE!"),EN=E("#NUM!"),ED=E("#DIV/0!"),ER=E("#REF!"),EA=E("#N/A"),EM=E("#NAME?"),EC=E("#CIRC!");
const Q=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const N=v=>{if(iE(v))return v;if(v===null)return 0;if(Q(v)==0)return v;if(Q(v)==2)return v?1:0;let t=v.trim();if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?\s*%?$/.test(t))return EV;let n=t.endsWith("%")?+t.slice(0,-1)/100:+t;return isFinite(n)?n:EN};
const T=v=>iE(v)?v:Q(v)==1?v:v===null?"":Q(v)==2?v?"TRUE":"FALSE":String(Number(v.toPrecision(15)));
const B=v=>{if(iE(v))return v;if(v===null)return!1;if(Q(v)==2)return v;if(Q(v)==0)return v!==0;let u=v.toUpperCase();return u=="TRUE"?!0:u=="FALSE"?!1:EV};
const I=v=>{let n=N(v);return iE(n)?n:Math.trunc(n)};
const C=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=Q(b)==0?0:Q(b)==1?"":!1;if(b===null)b=Q(a)==0?0:Q(a)==1?"":!1;let x=Q(a),y=Q(b);if(x!=y)return x<y?-1:1;if(x==0)return a<b?-1:a>b?1:0;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a==b?0:a?1:-1};
const DF=(y,m,d)=>{y-=m<=2?1:0;let e=F(y/400),o=y-e*400,p=(m+9)%12;return e*146097+o*365+F(o/4)-F(o/100)+F((153*p+2)/5)+d-1-719468};
const EP=DF(1899,12,30);
const CD=z=>{z+=719468;let e=F(z/146097),o=z-e*146097,q=F((o-F(o/1460)+F(o/36524)-F(o/146096))/365),y=q+e*400,d=o-(365*q+F(q/4)-F(q/100)),p=F((5*d+2)/153),dd=d-F((153*p+2)/5)+1,m=p<10?p+3:p-9;return[y+(m<=2?1:0),m,dd]};
function P(s){let p=0;const S=()=>{while(s[p]==" ")p++},RA=()=>{let m=/^\$?([A-Za-z])\$?(\d+)/.exec(s.slice(p));if(!m)return null;p+=m[0].length;return[m[1].toUpperCase().charCodeAt(0)-65,+m[2]]};
function cmp(){let l=cat();for(;;){S();let t=s.substr(p,2),o;if(t=="<>"||t=="<="||t==">="){o=t;p+=2}else if("=<>".includes(s[p]))o=s[p++];else return l;l=["o",o,l,cat()]}}
function L(n,o){let l=n();for(;;){S();if(!o.includes(s[p]))return l;let x=s[p++];l=["o",x,l,n()]}}
const cat=()=>L(add,"&"),add=()=>L(mul,"+-"),mul=()=>L(pow,"*/"),pow=()=>L(un,"^");
function un(){S();if(s[p]=="-"||s[p]=="+"){let o=s[p++];return["u",o,un()]}return post()}
function post(){let x=prim();for(;;){S();if(s[p]!="%")return x;p++;x=["%",x]}}
function prim(){S();let c=s[p];
if(c=="("){p++;let e=cmp();S();p++;return e}
if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(s.slice(p));p+=m[0].length;return["s",m[1].replace(/""/g,'"')]}
if(c>="0"&&c<="9"){let m=/^\d+(\.\d+)?/.exec(s.slice(p));p+=m[0].length;return["n",+m[0]]}
let a=RA();
if(a){S();if(s[p]==":"){p++;let b=RA();return["g",Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}return["r",a[0],a[1]]}
let w=/^[A-Za-z][A-Za-z0-9]*/.exec(s.slice(p)),wd=w?w[0]:"";p+=wd.length;S();
if(s[p]=="("){p++;let a=[];S();if(s[p]!=")")for(;;){a.push(cmp());S();if(s[p]==","){p++;continue}break}p++;return["c",wd.toUpperCase(),a]}
let u=wd.toUpperCase();return u=="TRUE"?["b",!0]:u=="FALSE"?["b",!1]:["?"]}
return cmp()}
function solve(tx){let cs=new Map(),ord=[];
for(let ln of tx.split("\n")){if(!ln)continue;let t=ln.indexOf("\t"),rf=ln.slice(0,t),ct=ln.slice(t+1),k=K(rf.charCodeAt(0)-65,+rf.slice(1));
if(ct[0]=="="){cs.set(k,{f:P(ct.slice(1))});ord.push([rf,k])}
else cs.set(k,{v:ct[0]=="'"?ct.slice(1):ct=="TRUE"?!0:ct=="FALSE"?!1:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct})}
let eg=new Map();
function col(n,o){if(!Array.isArray(n))return;if(n[0]=="r")o.push(K(n[1],n[2]));else if(n[0]=="g"){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(K(c,r))}else for(let x of n)col(x,o)}
for(let[k,c]of cs)if(c.f){let o=[];col(c.f,o);eg.set(k,o.filter(x=>cs.get(x)?.f))}
let cy=new Set();
for(let k of eg.keys()){let seen=new Set(),st=[...eg.get(k)];while(st.length){let x=st.pop();if(x==k){cy.add(k);break}if(seen.has(x))continue;seen.add(x);st.push(...(eg.get(x)||[]))}}
let memo=new Map();
function cv(k){let c=cs.get(k);if(!c)return null;if(!c.f)return c.v;if(cy.has(k))return EC;if(memo.has(k))return memo.get(k);memo.set(k,EC);let v;try{v=ev(c.f)}catch(e){v=e}memo.set(k,v);return v}
function rc(n){if(n[0]=="r")return[cv(K(n[1],n[2]))];let o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(cv(K(c,r)));return o}
let iR=n=>n[0]=="r"||n[0]=="g",bd=t=>t[0]=="r"?[t[1],t[2],t[1],t[2]]:[t[1],t[2],t[3],t[4]];
function lk(v,ls,ty){let last=-1;for(let i=0;i<ls.length;i++){let c=ls[i];if(c===null||iE(c)||Q(c)!=Q(v))continue;let m=C(v,c);if(ty==0){if(m==0)return i}else if(ty==1){if(m<0)break;last=i}else{if(m>0)break;last=i}}return last}
function ev(n){let t=n[0];
if("nsb".includes(t))return n[1];
if(t=="?")return EM;
if(t=="r")return cv(K(n[1],n[2]));
if(t=="g")return EV;
if(t=="%")return H(N(ev(n[1])))/100;
if(t=="u")return n[1]=="+"?ev(n[2]):-H(N(ev(n[2])));
if(t=="c")return call(n[1],n[2]);
let o=n[1],l=H(ev(n[2]));
if(o=="&")return T(l)+T(H(ev(n[3])));
if("=<>".includes(o[0])){let m=C(l,H(ev(n[3])));return o=="="?m==0:o=="<>"?m!=0:o=="<"?m<0:o==">"?m>0:o=="<="?m<=0:m>=0}
let a=H(N(l)),b=H(N(ev(n[3]))),z;
if(o=="/"){if(b==0)return ED;z=a/b}else if(o=="^"){if(a==0&&b==0)return EN;if(a==0&&b<0)return ED;z=Math.pow(a,b)}else z=o=="+"?a+b:o=="-"?a-b:a*b;
return isFinite(z)?z:EN}
function call(nm,a){let al=a.length;
if(["SUM","AVERAGE","MIN","MAX"].includes(nm)){let ns=[];
for(let x of a){if(iR(x)){for(let c of rc(x)){H(c);if(Q(c)==0)ns.push(c)}}else ns.push(H(N(ev(x))))}
if(nm=="MIN")return ns.length?Math.min(...ns):0;if(nm=="MAX")return ns.length?Math.max(...ns):0;let s=0;for(let x of ns)s+=x;if(!isFinite(s))return EN;return nm=="SUM"?s:ns.length?s/ns.length:ED}
if(nm=="COUNT"){let c=0;
for(let x of a){if(iR(x)){for(let v of rc(x))if(Q(v)==0)c++}else{let v;try{v=ev(x)}catch(e){continue}if(Q(v)==0||v===!0||v===!1)c++;else if(Q(v)==1&&!iE(N(v)))c++}}
return c}
if(nm=="IF"){if(al<2||al>3)return EV;return H(B(ev(a[0])))?ev(a[1]):al==3?ev(a[2]):!1}
if(nm=="VLOOKUP"){if(al<3||al>4)return EV;let v=H(ev(a[0]));if(v===null)return EA;if(!iR(a[1]))return EV;
let col=H(I(ev(a[2]))),ap=al==4?H(B(ev(a[3]))):!0;
let[c1,r1,c2,r2]=bd(a[1]);if(col<1)return EV;if(col>c2-c1+1)return ER;
let f=[];for(let r=r1;r<=r2;r++)f.push(cv(K(c1,r)));let pos=lk(v,f,ap?1:0);return pos<0?EA:cv(K(c1+col-1,r1+pos))}
if(nm=="INDEX"){if(al<2||al>3)return EV;if(!iR(a[0]))return EV;
let[c1,r1,c2,r2]=bd(a[0]),rows=r2-r1+1,cols=c2-c1+1,row,col;
if(al==2){let x=H(I(ev(a[1])));if(rows==1&&cols>1){row=1;col=x}else{row=x;col=1}}
else{row=H(I(ev(a[1])));col=H(I(ev(a[2])))}
if(row<1||col<1)return EV;if(row>rows||col>cols)return ER;return cv(K(c1+col-1,r1+row-1))}
if(nm=="MATCH"){if(al<2||al>3)return EV;let v=H(ev(a[0]));if(v===null)return EA;if(!iR(a[1]))return EV;
let ty=al==3?Math.sign(H(I(ev(a[2])))):1;
let[c1,r1,c2,r2]=bd(a[1]);if(r2>r1&&c2>c1)return EA;
let pos=lk(v,rc(a[1]),ty);return pos<0?EA:pos+1}
if(nm=="CONCAT"){let o="";
for(let x of a){if(iR(x)){for(let c of rc(x))o+=T(H(c))}else o+=T(H(ev(x)))}
return o}
if(nm=="LEFT"||nm=="RIGHT"){if(al<1||al>2)return EV;let t=T(H(ev(a[0]))),n=al==2?H(I(ev(a[1]))):1;
if(n<0)return EV;return nm=="LEFT"?t.slice(0,n):t.slice(Math.max(0,t.length-n))}
if(nm=="LEN"){if(al!=1)return EV;return T(H(ev(a[0]))).length}
if(nm=="DATE"){if(al!=3)return EV;let y=H(I(ev(a[0]))),m=H(I(ev(a[1]))),d=H(I(ev(a[2])));
if(y<1900||y>9999)return EN;let tm=y*12+m-1,y2=F(tm/12),sr=DF(y2,tm-y2*12+1,1)+d-1-EP;return sr<61||sr>2958465?EN:sr}
if(nm=="YEAR"||nm=="MONTH"||nm=="DAY"){if(al!=1)return EV;let f=F(H(N(ev(a[0]))));
if(f<61||f>2958465)return EN;let[y,m,d]=CD(f+EP);return nm=="YEAR"?y:nm=="MONTH"?m:d}
return EM}
return ord.map(([rf,k])=>{let v=cv(k);return rf+"\t"+(iE(v)?v.e:v===null?"0":Q(v)==0?String(v):Q(v)==2?v?"TRUE":"FALSE":JSON.stringify(v))}).join("\n")+"\n"}
for(let id of D("/input").sort()){M("/output/"+id,{recursive:!0});W("/output/"+id+"/values.txt",solve(R("/input/"+id+"/workbook.txt","utf8")))}
