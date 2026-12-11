(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pre=document.querySelector('.pre'),num=pre.querySelector('b');
  if(!window.gsap){pre.remove();document.querySelectorAll('.l span').forEach(function(s){s.style.transform='none'});return}
  gsap.registerPlugin(ScrollTrigger);

  /* preloader: count 0-100, then split curtain */
  var o={v:0};
  gsap.timeline({onComplete:function(){pre.remove()}})
    .to(o,{v:100,duration:reduce?.2:2,ease:'power2.inOut',onUpdate:function(){num.textContent=Math.round(o.v)}})
    .to(num,{yPercent:-120,duration:.5,ease:'power3.in'})
    .to(pre.querySelectorAll('i'),{yPercent:function(i){return i?100:-100},duration:.9,ease:'expo.inOut',stagger:.08},'-=.1')
    .to('.hero h1 .l span',{y:0,yPercent:0,duration:1.1,ease:'expo.out',stagger:.12},'-=.4');

  /* blob follows mouse with easing */
  var blob=document.querySelector('.blob'),bx=innerWidth*.6,by=innerHeight*.4,mx=bx,my=by;
  addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;mv(e)});
  gsap.ticker.add(function(){bx+=(mx-bx)*.06;by+=(my-by)*.06;blob.style.transform='translate('+bx+'px,'+by+'px)'});

  /* custom cursor */
  var dot=document.querySelector('.dot'),ring=document.querySelector('.ring'),rx=0,ry=0,px=0,py=0;
  function mv(e){px=e.clientX;py=e.clientY;dot.style.transform='translate('+px+'px,'+py+'px)'}
  gsap.ticker.add(function(){rx+=(px-rx)*.18;ry+=(py-ry)*.18;ring.style.transform='translate('+rx+'px,'+ry+'px)'});
  document.querySelectorAll('.card').forEach(function(c){
    c.addEventListener('pointerenter',function(){ring.classList.add('big');ring.textContent='VIEW'});
    c.addEventListener('pointerleave',function(){ring.classList.remove('big');ring.textContent=''});
  });
  /* magnetic buttons */
  document.querySelectorAll('.btn,.talk').forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.25,duration:.3})});
    b.addEventListener('pointerleave',function(){gsap.to(b,{x:0,y:0,duration:.6,ease:'elastic.out(1,.4)'})});
  });

  if(reduce)return;

  /* marquee: speeds up with scroll velocity */
  var mq=document.getElementById('mq'),mp=0,boost=0;
  ScrollTrigger.create({onUpdate:function(s){boost=Math.min(Math.abs(s.getVelocity())/300,18)}});
  gsap.ticker.add(function(){boost*=.92;mp-=1.2+boost;var w=mq.scrollWidth/2;if(mp<=-w)mp+=w;mq.style.transform='translateX('+mp+'px)'});

  /* pinned horizontal scroll */
  var track=document.getElementById('track');
  gsap.to(track,{x:function(){return -(track.scrollWidth-innerWidth)},ease:'none',
    scrollTrigger:{trigger:'.wh',start:'top top',end:function(){return '+='+(track.scrollWidth-innerWidth)},pin:true,scrub:.6,invalidateOnRefresh:true}});

  /* intro headline reveals once, scrubbed */
  gsap.from('.intro h2',{opacity:.1,y:60,scrollTrigger:{trigger:'.intro',start:'top 80%',end:'center 50%',scrub:true}});

  /* stats count up */
  document.querySelectorAll('[data-n]').forEach(function(el){
    var t=+el.dataset.n,c={v:0};
    ScrollTrigger.create({trigger:el,start:'top 85%',once:true,onEnter:function(){
      gsap.to(c,{v:t,duration:1.8,ease:'power2.out',onUpdate:function(){el.textContent=Math.round(c.v)}})}});
  });
})();
