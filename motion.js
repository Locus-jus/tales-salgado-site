(()=>{const menu=document.getElementById('menu'),nav=document.getElementById('nav');function close(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}});document.querySelectorAll('.atlas-layout').forEach(layout=>{const rows=[...layout.querySelectorAll('.area-row')],photos=[...layout.querySelectorAll('.atlas-photo')],caption=layout.querySelector('.atlas-caption');function select(i){photos.forEach((p,j)=>{p.classList.toggle('active',j===i);p.style.zIndex=j===i?'1':'0'});caption.textContent=`0${i+1} — ${rows[i].children[1].firstChild.textContent.toUpperCase()}`;}select(0);rows.forEach((r,i)=>{r.addEventListener('mouseenter',()=>select(i));r.addEventListener('focus',()=>select(i));})});const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(any-pointer: fine)');
const cursor=document.querySelector('.cursor');
if(cursor){
 cursor.innerHTML='<span class="cursor-halo"></span><span class="cursor-core"></span>';
 const core=cursor.querySelector('.cursor-core'),halo=cursor.querySelector('.cursor-halo'),root=document.documentElement;
 let x=0,y=0,tx=0,ty=0,last=0,raf=0,active=false,pressed=false;
 const interactive='a[href],button,[role="button"],[role="link"],summary,label,select,input[type="checkbox"],input[type="radio"],input[type="submit"]';
 const native='textarea,input:not([type]),input[type="text"],input[type="email"],input[type="search"],input[type="url"],input[type="tel"],input[type="password"],input[type="number"],[contenteditable]:not([contenteditable="false"])';
 const eligible=()=>fine.matches&&!reduced.matches&&!document.hidden;
 function position(el,px,py){el.style.transform=`translate3d(${px}px,${py}px,0) translate(-50%,-50%)`}
 function hide(){active=false;pressed=false;cursor.classList.remove('on','link','pressed');root.classList.remove('ts-cursor-active');if(raf)cancelAnimationFrame(raf);raf=0;last=0}
 function classify(target){if(!(target instanceof Element))return false;if(target.closest(native)){hide();return false}cursor.classList.toggle('link',Boolean(target.closest(interactive)));return true}
 function animate(t){raf=0;if(!active)return;const dt=last?Math.min((t-last)/1000,.05):1/60;last=t;const a=1-Math.exp(-24*dt);x+=(tx-x)*a;y+=(ty-y)*a;if(Math.hypot(tx-x,ty-y)<.25){x=tx;y=ty;position(halo,x,y);last=0;return}position(halo,x,y);raf=requestAnimationFrame(animate)}
 function move(e){if(e.pointerType!=='mouse'||!eligible()){hide();return}if(!classify(e.target))return;tx=e.clientX;ty=e.clientY;position(core,tx,ty);if(!active){x=tx;y=ty;position(halo,x,y);active=true;cursor.classList.add('on');root.classList.add('ts-cursor-active')}if(!raf&&Math.hypot(tx-x,ty-y)>.25){last=0;raf=requestAnimationFrame(animate)}}
 function refresh(){if(!active)return;if(!eligible()){hide();return}const target=document.elementFromPoint(tx,ty);if(!target){hide();return}classify(target)}
 window.addEventListener('pointermove',move,{passive:true});
 document.addEventListener('pointerout',e=>{if(e.relatedTarget===null)hide()},{passive:true});
 document.documentElement.addEventListener('pointerleave',hide,{passive:true});
 window.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){hide();return}if(active){pressed=true;cursor.classList.add('pressed')}},{passive:true});
 window.addEventListener('pointerup',()=>{pressed=false;cursor.classList.remove('pressed')},{passive:true});
 window.addEventListener('pointercancel',hide,{passive:true});
 window.addEventListener('blur',hide);window.addEventListener('pagehide',hide);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()});
 document.addEventListener('keydown',e=>{if(['Tab','Escape','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))hide()});
 window.addEventListener('scroll',refresh,{passive:true});window.addEventListener('hashchange',()=>requestAnimationFrame(refresh));
 reduced.addEventListener('change',hide);fine.addEventListener('change',hide);
}
if(reduced.matches||!fine.matches)return;let pending=false;window.addEventListener('scroll',()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{const hero=document.querySelector('.hero');if(hero&&hero.getBoundingClientRect().bottom>0){const v=Math.max(0,Math.min(window.scrollY,500));hero.querySelectorAll('.hero-image img').forEach(i=>i.style.transform=`scale(1.08) translateY(${v*.045}px)`)}pending=false})},{passive:true});})();
