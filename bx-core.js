(function(){'use strict';
var d=document,w=window,B=d.body;
var BX=w.BX={};
BX.reduce=w.matchMedia('(prefers-reduced-motion: reduce)').matches;
BX.fine=w.matchMedia('(pointer: fine)').matches;
BX.$=function(s){return d.querySelector(s)};
BX.$$=function(s){return [].slice.call(d.querySelectorAll(s))};
BX.mk=function(t,c,h){var e=d.createElement(t);e.className=c;if(h)e.innerHTML=h;B.appendChild(e);return e};
BX.toast=function(m){var t=d.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(BX.tt);BX.tt=setTimeout(function(){t.classList.remove('show')},2400)};
var snd=false,ac=null;
BX.beep=function(f,t){if(!snd)return;try{ac=ac||new(w.AudioContext||w.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.05,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+t);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+t)}catch(e){}};
BX.toggleSound=function(){snd=!snd;BX.toast(snd?'Sound on':'Sound off');BX.beep(740,.15)};
var cv=BX.mk('canvas','bx-fx'),cx=cv.getContext('2d'),parts=[],mx=-100,my=-100,rx=-100,ry=-100,cur=null,dot=null;
if(BX.fine&&!BX.reduce){cur=BX.mk('div','bx-cursor');dot=BX.mk('div','bx-dot')}
function fit(){cv.width=w.innerWidth;cv.height=w.innerHeight}
fit();w.addEventListener('resize',fit);
function pick(){return Math.random()<.25?'251,191,36':'103,232,249'}
BX.burst=function(x,y,n){if(BX.reduce)return;for(var i=0;i<n;i++){var a=Math.random()*6.283,s=2+Math.random()*5;parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,l:1,d:.016,g:.12,s:3+Math.random()*3,c:pick()})}};
w.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;if(dot)dot.style.transform='translate('+mx+'px,'+my+'px)';if(cur&&Math.random()<.6)parts.push({x:mx,y:my,vx:(Math.random()-.5)*.8,vy:(Math.random()-.5)*.8,l:1,d:.03,g:0,s:2+Math.random()*2,c:pick()})},{passive:true});
function frame(){if(cur){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;cur.style.transform='translate('+rx+'px,'+ry+'px)'}cx.clearRect(0,0,cv.width,cv.height);for(var i=parts.length-1;i>=0;i--){var p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.l-=p.d;if(p.l<=0){parts.splice(i,1);continue}cx.fillStyle='rgba('+p.c+','+p.l.toFixed(2)+')';cx.beginPath();cx.arc(p.x,p.y,p.s*p.l,0,6.283);cx.fill()}requestAnimationFrame(frame)}
frame();
var lastH=null;
d.addEventListener('mouseover',function(e){var t=e.target.closest?e.target.closest('a,button,input,.contact-tile,.project-card,.skill-card'):null;if(cur)cur.classList.toggle('big',!!t);if(t&&t!==lastH){lastH=t;BX.beep(900,.05)}else if(!t){lastH=null}});
d.addEventListener('click',function(e){BX.burst(e.clientX,e.clientY,18);BX.beep(520+Math.random()*300,.12)});
BX.confetti=function(){for(var i=0;i<6;i++)setTimeout(function(){BX.burst(Math.random()*w.innerWidth,40+Math.random()*w.innerHeight*.3,40)},i*120)};
BX.party=function(){B.classList.add('bx-party');BX.confetti();var n=0,iv=setInterval(function(){BX.confetti();if(++n>4)clearInterval(iv)},1200);setTimeout(function(){B.classList.remove('bx-party')},7000)};
BX.$$('.btn,.switch-btn,.project-filter,.skill-filter,.contact-tile').forEach(function(b){b.addEventListener('mousemove',function(e){if(BX.reduce||!BX.fine)return;var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.24).toFixed(1)+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})});
})();
