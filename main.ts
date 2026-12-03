import{readFileSync as t,readdirSync as n,mkdirSync as e,writeFileSync as r}from"node:fs";
const s=t=>t?.e,i=t=>t?.r,o=t=>{throw t},c=t=>s(t)?o(t):t,
l=(t,n,e)=>(t.length<n||t.length>e)&&o(a),u=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"],
[f,a,h,p,d,g,m]=u.map(t=>({e:t})),E=Math.trunc,U=t=>null==t?3:t===+t?0:t===t+""?1:2,
A=Date.UTC(1899,11,31),T=(t,n,e)=>(Date.UTC(t,n-1,1)-A)/864e5+(t>1900||1900==t&&n>2?1:0)+e-1;
function M(t){let n=t.trim(),e=1;if(n.endsWith("%")&&(e=.01,n=n.slice(0,-1).trim()),/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(n)){const t=+n*e;return isFinite(t)?t:g}
return 1==e?function(t){let n,e,r,s;if(!(n=t.match(/^(\d+)[-/](\d+)[-/](\d+)$/)))return null;
if(4==n[1].length?(e=+n[1],r=+n[2],s=+n[3]):(r=+n[1],s=+n[2],e=(t=>+t+(+t<100?+t<=29?2e3:1900:0))(n[3])),r<1||r>12||e<1900||e>9999||s<1)return null;
if(1900==e&&2==r&&29==s)return 60;if(s>T(e,r+1,1)-T(e,r,1))return null;const i=T(e,r,s);return i>=1?i:null}(n):null}
function w(t){let n=t.toPrecision(15);if(n.includes("e")){const[t,e]=n.split("e"),r="-"==t[0],s=t.replace(/[-.]/g,""),i=t.indexOf(".")-r+ +e;n=(r?"-":"")+(i>0?s.padEnd(i,"0").slice(0,i)+"."+s.slice(i):"0."+"0".repeat(-i)+s)}
return n.replace(/0+$/,"").replace(/\.$/,"")}
const O=t=>{c(t),i(t)&&o(a)};function C(t){return O(t),t===+t?t:t===t+""?c(M(t))??o(a):+t}
function $(t){return O(t),t===t+""?t:t===+t?w(t):null==t?"":t?"TRUE":"FALSE"}
function v(t){if(O(t),t===t+""){const n=t.trim().toUpperCase();return"TRUE"==n||"FALSE"!=n&&o(a)}return t===+t?0!=t:t??!1}
function F(t,n){if(null==t&&null==n)return 0;null==t&&(t=[0,"",!1][U(n)]),null==n&&(n=[0,"",!1][U(t)]);const e=U(t),r=U(n);return e-r?e<r?-1:1:(1==e&&(t=t.toUpperCase(),n=n.toUpperCase()),(t>n)-(n>t))}
function x(t){const n=t.match(/^\$?([A-Z]+)\$?(\d+)$/i);if(!n)return null;let e=0;for(const t of n[1])e=26*e+(31&t.charCodeAt());const r=+n[2];return[e,r,16385>e&&r>0&&1048577>r]}
function L(t){const n=function(t){const n=[];let e=0;for(;t.slice(e).trim();){const r=t.slice(e).match(/^\s*(?:"((?:[^"]|"")*)"|((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([\w$]+)|(<>|[<>=]=?|[-+*/^%(),:&]))/i);r||o(0),e+=r[0].length,n.push(null!=r[1]?["s",r[1].replace(/""/g,'"')]:null!=r[2]?["n",+r[2]]:null!=r[3]?["w",r[3]]:["o",r[4]])}
return n.push(["o",""]),n}(t);let e=0;const r=()=>n[e],s=()=>n[e++];
function i(t){return"o"==r()[0]&&r()[1]==t?(e++,1):0}
const c=t=>"544332111"["^*/-+&<>=".indexOf(t[0])];
function l(t){let n=u();for(;;){const e=r(),i=c(e[1]);if("o"!=e[0]||!i||i<t)return n;n=["x",s()[1],n,l(+i+1)]}}
function u(){if(i("-"))return["u","-",u()];if(i("+"))return["u","+",u()];let t,n=s();if("ns".includes(n[0]))t=n;else if("("==n[1])t=l(0),i(")")||o(0);
else if("w"==n[0]){const e=n[1],r=e.toUpperCase();if(i("(")){const n=[];if(!i(")")){do{n.push(l(1))}while(i(","));i(")")||o(0)}t=["c",r,n]}
else if("TRUE"==r||"FALSE"==r)t=["t","T"==r[0]];else{const n=x(e);if(n)if(i(":")){const e=x(s()[1]);e||o(0);const[r,i]=n,[c,l]=e;t=["g",Math.min(r,c),Math.min(i,l),Math.max(r,c),Math.max(i,l),n[2]&&e[2]]}else t=["r",n[0],n[1],n[2]];else t=["e",p]}}
else o(0);for(;i("%");)t=["u","%",t];return t}
const f=l(1);return r()[1]&&o(0),f}
function N(t){if(""===t)return null;if('"'==t[0])try{return JSON.parse(t)}catch{return t}return/^(true|false)$/i.test(t)?/^t/i.test(t):u.includes(t)?{e:t}:M(t)??t}
function D(t){const n=new Map;for(const e of t.split(/\r\n?|\n/)){if(!e)continue;let t,r;const s=e.indexOf("\t");if(s>=0)t=e.slice(0,s).trim(),r=e.slice(s+1);else{const n=e.match(/^(\$?[A-Z]+\$?\d+)=(.*)$/i);if(!n)continue;t=n[1],r=n[2].trim()}
const i=x(t);if(!i)continue;const[o,c]=i,l={c:o,r:c,ref:t,f:"="==r[0]};if(l.f)try{l.ast=L(r.slice(1))}catch{}else l.v=N(r);n.set(o+","+c,l)}
const e=[],r=new Set,u=t=>e.slice(t).forEach(t=>r.add(t)),O=(t,e)=>{const r=n.get(t+","+e);return r?r.f?D(r):r.v:null};
function D(t){if(void 0!==t.memo)return t.memo;if(r.has(t))return t.memo=m;const n=e.indexOf(t);n>=0&&(u(n),o(m)),e.push(t);try{return t.memo=I(t.ast)}catch(n){return t.memo=s(n)?n:a}finally{e.pop()}}
const R=t=>((t,n,e,r,s=[])=>{for(let i=n;i<=r;i++)for(let n=t;n<=e;n++)s.push(O(n,i));return{w:e-t+1,h:r-n+1,vals:s}})(...t.r),S=t=>C(I(t)),y=t=>{const n=c(I(t[0]));return i(n)&&o(a),[n,R(c(I(t[1])))]};
function I(t){const n=t[0];if("nste".includes(n))return"e"==n?o(t[1]):"n"!=n||isFinite(t[1])?t[1]:o(g);if("r"==n)return t[3]?O(t[1],t[2]):o(h);
if("g"==n){t[5]||o(h);const[,n,r,s,i]=t;return e.some((t,e)=>t.c>=n&&t.c<=s&&t.r>=r&&t.r<=i&&(u(e),o(m))),{r:[n,r,s,i]}}
if("u"==n){const n=C(I(t[2]));return"-"==t[1]?-n:"+"==t[1]?n:n/100}
if("x"==n){const n=t[1],e=c(I(t[2])),r=c(I(t[3]));if("&"==n)return $(e)+$(r);if("=<>".includes(n[0])){(i(e)||i(r))&&o(a);const t=F(e,r);return"="==n?0==t:"<>"==n?0!=t:"<"==n[0]?t<n.length-1:t>1-n.length}
const s=C(e),l=C(r),u="+"==n?s+l:"-"==n?s-l:"*"==n?s*l:"/"==n?l?s/l:o(f):0==s?0==l?o(g):0>l?o(f):0:0>s&&l%1?o(g):s**l;return isFinite(u)||o(g),u}
if("c"==n){const[,n,e]=t;if("IF"==n)return l(e,2,3),v(I(e[0]))?I(e[1]):!!e[2]&&I(e[2]);
if(/^(SUM|AVERAGE|MIN|MAX|COUNT)$/.test(n)){e.length||o(a);const t=[];for(const r of e){const e=c(I(r));if(i(e))for(const r of R(e).vals)s(r)?"O"!=n[1]&&o(r):r===+r&&t.push(r);
else if(e===+e)t.push(e);else if(!("r"==r[0]||"INDEX"==r[1]||"VLOOKUP"==r[1]))if(2==U(e))t.push(+e);else if(e===e+""){const r=M(e);s(r)?o(r):null!=r?t.push(r):"O"==n[1]||o(a)}}
const r=t.reduce((t,n)=>t+n,0);return"O"==n[1]?t.length:"U"==n[1]||"V"==n[1]?(isFinite(r)||o(g),"U"==n[1]?r:t.length?r/t.length:o(f)):t.length?"I"==n[1]?Math.min(...t):Math.max(...t):0}
if("DATE"==n){3!=e.length&&o(a);let[t,n,r]=e.map(t=>E(S(t)));1900>t&&(t+=1900);const s=12*t+n-1,i=T(~~(s/12),s%12+1,r);return i<0||i>2958465?o(g):i}
if(/^(YEAR|MONTH|DAY)$/.test(n)){1!=e.length&&o(a);const t=E(S(e[0]));return(0>t||t>2958465)&&o(g),(t=>{if(60==t)return[1900,2,29];const n=new Date(A+864e5*(t>60?t-1:t));return[n.getUTCFullYear(),n.getUTCMonth()+1,n.getUTCDate()]})(t)["YMD".indexOf(n[0])]}
if(/^(LEFT|RIGHT)$/.test(n)){l(e,1,2);const t=$(I(e[0])),r=e[1]?E(S(e[1])):1;return 0>r&&o(a),"L"==n[0]?t.slice(0,r):t.slice(-r||t.length)}
if("LEN"==n)return 1!=e.length&&o(a),$(I(e[0])).length;
if("CONCAT"==n){e.length||o(a);let t="";for(const n of e){const e=c(I(n));for(const n of i(e)?R(e).vals:[e])t+=$(n)}return t}
if("MATCH"==n){l(e,2,3);const[t,n]=y(e);n.w>1&&n.h>1&&o(d);const r=Math.sign(e[2]?E(S(e[2])):1);let i=-1;for(const[e,o]of n.vals.entries())if(!s(o))if(0==r){if(!F(o,t))return e+1}else{const n=F(o,t);(1==r?0>=n:n>=0)&&(i=e)}return 0==r||i<0?o(d):i+1}
if("VLOOKUP"==n){l(e,3,4);const[t,n]=y(e),r=E(S(e[2]));r<1&&o(a),r>n.w&&o(h);const i=!e[3]||v(I(e[3]));let c=-1;for(let e=0;e<n.h;e++){const r=n.vals[e*n.w];if(!s(r))if(i)0>=F(r,t)&&(c=e);else if(!F(r,t)){c=e;break}}return c<0?o(d):n.vals[c*n.w+r-1]}
if("INDEX"==n){l(e,2,3);const t=c(I(e[0])),n=R(t),[r,s,i,u]=t.r;let f=E(S(e[1])),p=e[2]?E(S(e[2])):1==n.h?(f=1,E(S(e[1]))):1;return(f<0||p<0||!e[2]&&f<1)&&o(a),(f>n.h||p>n.w)&&o(h),0==f&&0==p?{r:t.r}:0==f?{r:[r+p-1,s,r+p-1,u]}:0==p?{r:[r,s+f-1,i,s+f-1]}:n.vals[(f-1)*n.w+p-1]}
if("TRUE"==n||"FALSE"==n)return e.length&&o(a),"T"==n[0];o(p)}
o(a)}
const V=t=>s(t)?t.e:i(t)?a.e:null==t?"0":t===+t?w(t):t===t+""?JSON.stringify(t):t?"TRUE":"FALSE",Y=[];for(const t of n.values())if(t.f){let n="#VALUE!";try{n=V(D(t))}catch{}Y.push(t.ref+"\t"+n)}
return Y.length?Y.join("\n")+"\n":""}
const R=process.argv.slice(2),S=new Set;(R.length?R:["/input"]).forEach(t=>{try{for(const e of n(t,{recursive:true}))e.endsWith("workbook.txt")&&S.add(t+"/"+e)}catch{}});
const y=(t,n)=>{try{e(t.replace(/\/[^/]*$/,""),{recursive:true}),r(t,n)}catch{}};for(const n of S){const e=n.split("/").at(-2);let r="";try{r=D(t(n,"utf8"))}catch{}y("/output/"+e+"/values.txt",r)}
