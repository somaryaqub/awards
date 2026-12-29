(function(){var cv=document.querySelector('.rp');if(!cv)return;
var W=cv.dataset.w==='1',ctx=cv.getContext('2d'),P=new Path2D(cv.dataset.d),dpr=Math.min(window.devicePixelRatio||1,2),w,h;
function size(){w=innerWidth;h=innerHeight;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
size();addEventListener('resize',size);
var pk=W?.42:.11,pm=W?.2:.05,lw=W?1.6:1.2,cyc=30000,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function al(p){return p<.35?pk*p/.35:p<.7?pk+(pm-pk)*(p-.35)/.35:pm*(1-p)/.3}
function draw(t){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.strokeStyle='#FAFAF2';ctx.lineJoin='round';
for(var i=0;i<8;i++){var p=((t/cyc)+(2+i*2.25)/18)%1,sc=(.2+4.2*p)*4.5;
ctx.setTransform(dpr*sc,0,0,dpr*sc,dpr*w/2,dpr*h/2);ctx.lineWidth=lw/sc;ctx.globalAlpha=still?.06:al(p);ctx.stroke(P)}}
function f(t){draw(t);requestAnimationFrame(f)}
if(still)draw(6000);else requestAnimationFrame(f)})();
