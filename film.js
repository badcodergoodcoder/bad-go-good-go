function film(seconds,paint){
 const seek=document.querySelector('input'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let t=0,old=0,running=false,visible=false,id=0;
 function show(){paint(t);seek.value=t;seek.setAttribute('aria-valuetext',Math.round(t*100)+'%')}
 function tick(now){
  if(!visible||!running)return;
  if(old)t=Math.min(1,t+Math.min(80,now-old)/1000/seconds);
  old=now;show();if(t<1)id=requestAnimationFrame(tick);else running=false
 }
 function play(){cancelAnimationFrame(id);old=0;running=true;id=requestAnimationFrame(tick)}
 seek.oninput=()=>{running=false;t=Number(seek.value);show()};
 seek.onpointerdown=()=>running=false;
 seek.onchange=()=>{if(t===0&&!reduce.matches)play()}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&running)play()}).observe(document.body);
 if(reduce.matches)t=1;else play();show()
}
