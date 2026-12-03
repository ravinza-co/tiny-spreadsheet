import{readFileSync as t,readdirSync as n,mkdirSync as e,writeFileSync as r}from"node:fs";
const o=t=>t?.e,s=t=>t?.r,c=t=>{throw t},i=t=>o(t)?c(t):t,f=(t,n,e)=>(t.length<n||t.length>e)&&c(l);
const[u,l,a,h,g,d,m]=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"].map(t=>({e:t}));
const p=Math.trunc,w=t=>null==t?3:t===+t?0:t===t+""?1:2,M=Date.UTC(1899,11,30);
function E(t){const n=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(t);
if(!n)return null;const e=n[2]?+n[1]/100:+n[1];return isFinite(e)?e:d}
const A=t=>{i(t),s(t)&&c(l)};
function U(t){return A(t),t===+t?t:t===t+""?i(E(t))??c(l):+t}
function T(t){return A(t),t===t+""?t:t===+t?function(t){return 0===t?"0":String(Number(t.toPrecision(15)))}(t):null==t?"":t?"TRUE":"FALSE"}
function v(t){if(A(t),t===t+""){const n=t.toUpperCase();return"TRUE"==n||"FALSE"!=n&&c(l)}return t===+t?0!=t:t??!1}
function C(t,n){if(null==t&&null==n)return 0;null==t&&(t=[0,"",!1][w(n)]),null==n&&(n=[0,"",!1][w(t)]);
const e=w(t),r=w(n);return e-r?e<r?-1:1:(1==e&&(t=t.toLowerCase(),n=n.toLowerCase()),(t>n)-(n>t))}
function F(t){const n=t.match(/^\$?([A-Z])\$?([1-9]\d{0,2})$/);return n?[n[1].charCodeAt(0)-64,+n[2],1]:null}
function L(t){const n=function(t){const n=[];let e=0;
for(;t.slice(e).trim();){const r=t.slice(e).match(/^\s*(?:"((?:[^"]|"")*)"|((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([\w$.]+)|(<>|[<>=]=?|[-+*/^%(),:&]))/i);
r||c(0),e+=r[0].length,n.push(null!=r[1]?["s",r[1].replace(/""/g,'"')]:null!=r[2]?["n",+r[2]]:null!=r[3]?["w",r[3]]:["o",r[4]])}
return n.push(["o",""]),n}(t);let e=0;const r=()=>n[e],o=()=>n[e++];
function s(t){return"o"==r()[0]&&r()[1]==t?(e++,1):0}
const i=t=>"544332111"["^*/-+&<>=".indexOf(t[0])];
function f(t){let n=u();for(;;){const e=r(),s=i(e[1]);if("o"!=e[0]||!s||s<t)return n;n=["x",o()[1],n,f(+s+1)]}}
function u(){if(s("-"))return["u","-",u()];if(s("+"))return["u","+",u()];let t,n=o();
if("ns".includes(n[0]))t=n;else if("("==n[1])t=f(0),s(")")||c(0);
else if("w"==n[0]){const e=n[1];if(s("(")){const n=[];if(!s(")")){do{n.push(f(1))}while(s(","));s(")")||c(0)}t=["c",e,n]}
else if("TRUE"==e||"FALSE"==e)t=["t","T"==e[0]];
else{const n=F(e);if(n)if(s(":")){const e=F(o()[1]);e||c(0);const[r,s]=n,[i,f]=e;
t=["g",Math.min(r,i),Math.min(s,f),Math.max(r,i),Math.max(s,f),n[2]&&e[2]]}else t=["r",n[0],n[1],n[2]];else t=["e",h]}}else c(0);
for(;s("%");)t=["u","%",t];return t}const l=f(1);return r()[1]&&c(0),l}
function S(t){return"'"==t[0]?t.slice(1):"TRUE"==t||"FALSE"!=t&&(/^-?\d+(\.\d+)?$/.test(t)?+t:t)}
function $(t){const n=new Map;for(const e of t.split(/\r\n?|\n/)){if(!e)continue;let t,r;const o=e.indexOf("\t");
if(o>=0)t=e.slice(0,o).trim(),r=e.slice(o+1);
else{const n=e.match(/^(\$?[A-Z]+\$?\d+)=(.*)$/i);if(!n)continue;t=n[1],r=n[2].trim()}
const s=F(t);if(!s)continue;const[c,i]=s,f={c,r:i,ref:t,f:"="==r[0]};
if(f.f)try{f.ast=L(r.slice(1))}catch{}else f.v=S(r);n.set(c+","+i,f)}
const e=new Set;{const t=new Map,r=(t,e)=>{if(t)if("r"==t[0]){const r=n.get(t[1]+","+t[2]);r?.f&&e.add(r)}
else if("g"==t[0])for(const r of n.values())r.f&&r.c>=t[1]&&r.c<=t[3]&&r.r>=t[2]&&r.r<=t[4]&&e.add(r);
else if("x"==t[0])r(t[2],e),r(t[3],e);else if("u"==t[0])r(t[2],e);else if("c"==t[0])for(const n of t[2])r(n,e)};
for(const e of n.values())if(e.f){const n=new Set;r(e.ast,n),t.set(e,[...n])}
let o=0;const s=new Map,c=new Map,i=new Set,f=[],u=n=>{s.set(n,o),c.set(n,o),o++,f.push(n),i.add(n);
for(const e of t.get(n))s.has(e)?i.has(e)&&c.set(n,Math.min(c.get(n),s.get(e))):(u(e),c.set(n,Math.min(c.get(n),c.get(e))));
if(c.get(n)===s.get(n)){const r=[];let o;do{o=f.pop(),i.delete(o),r.push(o)}while(o!==n);
if(r.length>1||t.get(n).includes(n))for(const t of r)e.add(t)}};for(const n of t.keys())s.has(n)||u(n)}
const r=(t,e)=>{const r=n.get(t+","+e);return r?r.f?A(r):r.v:null};
function A(t){if(void 0!==t.memo)return t.memo;if(e.has(t))return t.memo=m;try{return t.memo=R(t.ast)}catch(n){return t.memo=o(n)?n:l}}
const $=t=>((t,n,e,o,s=[])=>{for(let c=n;c<=o;c++)for(let n=t;n<=e;n++)s.push(r(n,c));return{w:e-t+1,h:o-n+1,vals:s}})(...t.r);
const x=t=>U(R(t)),O=t=>"g"==t[0]?(t[5]||c(a),{r:[t[1],t[2],t[3],t[4]]}):"r"==t[0]?(t[3]||c(a),{r:[t[1],t[2],t[1],t[2]]}):c(l);
const N=t=>{const n=i(R(t[0]));return s(n)&&c(l),null==n&&c(g),[n,$(O(t[1]))]};
const y=(t,n,e)=>{let r=-1;for(let s=0;s<n.length;s++){const c=n[s];if(null==c||o(c)||w(c)!=w(t))continue;
const i=C(c,t);if(0==e){if(0==i)return s}else{if(!(1==e?0>=i:i>=0))break;r=s}}return r};
function R(t){const n=t[0];if("nste".includes(n))return"e"==n?c(t[1]):"n"!=n||isFinite(t[1])?t[1]:c(d);
if("r"==n)return t[3]?r(t[1],t[2]):c(a);if("g"==n)return t[5]||c(a),{r:[t[1],t[2],t[3],t[4]]};
if("u"==n){if("+"==t[1]){const n=i(R(t[2]));return s(n)&&c(l),n}const n=U(R(t[2]));return"-"==t[1]?0==n?0:-n:n/100}
if("x"==n){const n=t[1],e=t=>{try{const n=R(t);return s(n)?l:n}catch(t){return o(t)?t:l}},r=e(t[2]),f=e(t[3]);
if("&"==n)return T(r)+T(f);if("=<>".includes(n[0])){i(r),i(f);const t=C(r,f);
return"="==n?0==t:"<>"==n?0!=t:"<"==n[0]?t<n.length-1:t>1-n.length}
const a=U(r),h=U(f),g="+"==n?a+h:"-"==n?a-h:"*"==n?a*h:"/"==n?h?a/h:c(u):0==a?0==h?c(d):0>h?c(u):0:0>a&&h%1?c(d):a**h;
return isFinite(g)||c(d),g}
if("c"==n){const[,n,e]=t;if("IF"==n)return f(e,2,3),v(R(e[0]))?R(e[1]):!!e[2]&&R(e[2]);
if(/^(SUM|AVERAGE|MIN|MAX|COUNT)$/.test(n)){e.length||c(l);const t=[];
for(const r of e)if("g"==r[0]||"r"==r[0]){const e=i(R(r));for(const r of s(e)?$(e).vals:[e])o(r)?"O"!=n[1]&&c(r):r===+r&&t.push(r)}
else if("O"==n[1]){let n;try{n=R(r)}catch{continue}if(s(n)||o(n))continue;(n===+n||2==w(n)||n===n+""&&null!=E(n))&&t.push(0)}
else t.push(U(R(r)));const r=t.reduce((t,n)=>t+n,0);
return"O"==n[1]?t.length:"U"==n[1]||"V"==n[1]?(isFinite(r)||c(d),"U"==n[1]?r:t.length?r/t.length:c(u)):t.length?"I"==n[1]?Math.min(...t):Math.max(...t):0}
if("DATE"==n){3!=e.length&&c(l);const[t,n,r]=e.map(t=>p(x(t)));(t<1900||t>9999)&&c(d);
const o=12*t+n-1,s=Math.floor(o/12),i=((t,n,e)=>(Date.UTC(t,n-1,1)-M)/864e5+e-1)(s,o-12*s+1,r);
return i<61||i>2958465?c(d):i}
if(/^(YEAR|MONTH|DAY)$/.test(n)){1!=e.length&&c(l);const t=Math.floor(x(e[0]));
return(t<61||t>2958465)&&c(d),(t=>{const n=new Date(M+864e5*t);return[n.getUTCFullYear(),n.getUTCMonth()+1,n.getUTCDate()]})(t)["YMD".indexOf(n[0])]}
if(/^(LEFT|RIGHT)$/.test(n)){f(e,1,2);const t=T(R(e[0])),r=e[1]?p(x(e[1])):1;
return 0>r&&c(l),"L"==n[0]?t.slice(0,r):t.slice(-r||t.length)}
if("LEN"==n)return 1!=e.length&&c(l),T(R(e[0])).length;
if("CONCAT"==n){e.length||c(l);let t="";for(const n of e){const e=i(R(n));for(const n of s(e)?$(e).vals:[e])t+=T(n)}return t}
if("MATCH"==n){f(e,2,3);const[t,n]=N(e),r=Math.sign(e[2]?p(x(e[2])):1);n.w>1&&n.h>1&&c(g);
const o=y(t,n.vals,r);return o<0?c(g):o+1}
if("VLOOKUP"==n){f(e,3,4);const[t,n]=N(e),r=p(x(e[2]));r<1&&c(l),r>n.w&&c(a);
const o=!e[3]||v(R(e[3])),s=[];for(let t=0;t<n.h;t++)s.push(n.vals[t*n.w]);
const i=y(t,s,o?1:0);return i<0?c(g):n.vals[i*n.w+r-1]}
if("INDEX"==n){f(e,2,3);const t=$(O(e[0]));let n=p(x(e[1])),r=e[2]?p(x(e[2])):1==t.h&&t.w>1?(n=1,p(x(e[1]))):1;
return(n<1||r<1)&&c(l),(n>t.h||r>t.w)&&c(a),t.vals[(n-1)*t.w+r-1]}c(h)}c(l)}
const D=t=>o(t)?t.e:s(t)?l.e:null==t?"0":t===+t?String(0===t?0:t):t===t+""?JSON.stringify(t):t?"TRUE":"FALSE",I=[];
for(const t of n.values())if(t.f){let n="#VALUE!";try{n=D(A(t))}catch{}I.push(t.ref+"\t"+n)}
return I.length?I.join("\n")+"\n":""}
const x=process.argv.slice(2),O=new Set;
(x.length?x:["/input"]).forEach(t=>{try{for(const e of n(t,{recursive:true}))e.endsWith("workbook.txt")&&O.add(t+"/"+e)}catch{}});
const N=(t,n)=>{try{e(t.replace(/\/[^/]*$/,""),{recursive:true}),r(t,n)}catch{}};
for(const n of O){const e=n.split("/").at(-2);let r="";try{r=$(t(n,"utf8"))}catch{}N("/output/"+e+"/values.txt",r)}
