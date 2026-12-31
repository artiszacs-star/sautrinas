/* Šautriņu dēlis un noteikumi, izmēri milimetros */
const Darts=(()=>{
const S=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],R={in:6.35,out:15.9,t0:99,t1:107,d0:162,d1:170,rim:225.5};
const hit=(x,y)=>{const r=Math.hypot(x,y);if(r<=R.in)return{n:25,m:2,s:50};if(r<=R.out)return{n:25,m:1,s:25};if(r>R.d1)return{n:0,m:0,s:0};
  const i=Math.floor(((Math.atan2(x,y)/Math.PI*10+20.5)%20)),n=S[i],m=r>=R.d0?2:r>=R.t0&&r<=R.t1?3:1;return{n,m,s:n*m}};
const at=(n,m)=>{if(n===25)return m===2?[0,0]:[0,11];const a=S.indexOf(n)*Math.PI/10,r=m===3?103:m===2?166:134;return[Math.sin(a)*r,Math.cos(a)*r]};
const name=h=>h.m===0?'0':h.n===25?(h.m===2?'BULL':'25'):(h.m===3?'T':h.m===2?'D':'')+h.n;
const ALL=[];for(let n=20;n>0;n--)for(const m of[3,2,1])ALL.push({n,m,s:n*m});ALL.push({n:25,m:2,s:50},{n:25,m:1,s:25});
const fin=[20,16,8,12,18,10,4,2,6,14,24,1,3,5,7,9,11,13,15,17,19],easy=h=>h.n===25&&h.m===2?3.2:h.m===1?(h.n===25?3:0):h.m===3?2:1.2;
/* labākais ceļš līdz nullei ar d šautriņām; dbl = jābeidz ar dubulto */
const memo=new Map();
function out(r,d,dbl){const k=r+'|'+d+dbl;if(memo.has(k))return memo.get(k);let best=null,c=1e9;
  for(const h of ALL){if(h.s>r||h.s===0)continue;const l=r-h.s;let p=null,q=0;
    if(l===0){if(dbl&&h.m!==2)continue;p=[h];q=dbl?1+(h.n===25?2:fin.indexOf(h.n)*.03):easy(h)+.01*h.n}
    else if(d>1&&!(dbl&&l===1)){const u=out(l,d-1,dbl);if(!u)continue;p=[h,...u.p];q=u.c+easy(h)+1.6+(h.m===1?.004*(20-h.n):0)}
    if(p&&q<c){c=q;best={p,c}}}
  memo.set(k,best);return best}
/* kur mērķēt */
function aim(r,d,dbl){const o=out(r,d,dbl);if(o)return o.p[0];if(r>180||r-60>1)return r-60>(dbl?1:0)?{n:20,m:3,s:60}:{n:20,m:1,s:20};
  for(const n of[20,18,16,14,12,10,8,6,4,2,1])if(r-n>1)return{n,m:1,s:n};return{n:1,m:1,s:1}}
/* viens metiens spēlē 301/501: vai pārsniegts, vai beigts */
const apply=(r,h,dbl)=>{const l=r-h.s;if(l<0||(dbl&&l===1)||(l===0&&dbl&&h.m!==2))return{bust:true};return{left:l,win:l===0}};
return{S,R,hit,at,name,out,aim,apply,ALL}})();
if(typeof module!=='undefined')module.exports=Darts;
