(function(){'use strict';
var d=document,w=window,BX=w.BX;if(!BX)return;
var $=BX.$,$$=BX.$$;
var ic=$('#integral-canvas'),sl=$('#limit-slider');
if(ic&&sl){
var drag=false;
var mn=function(){return parseFloat(sl.min)||0},mxv=function(){return parseFloat(sl.max)||6.283};
var setV=function(v){sl.value=v;sl.dispatchEvent(new Event('input'))};
var setB=function(e){var r=ic.getBoundingClientRect();var x=(e.clientX-r.left)/r.width*ic.width;var v=(x-34)/(ic.width-52)*6.283;v=Math.max(mn(),Math.min(mxv(),v));setV(v);BX.beep(300+v*90,.04)};
ic.style.cursor='ew-resize';ic.style.touchAction='none';
ic.addEventListener('pointerdown',function(e){drag=true;setB(e)});
w.addEventListener('pointermove',function(e){if(drag)setB(e)});
w.addEventListener('pointerup',function(){drag=false});
ic.addEventListener('dblclick',function(){var t0=performance.now();(function s(n){var p=Math.min(1,(n-t0)/2500);setV(mn()+(mxv()-mn())*p);if(p<1)requestAnimationFrame(s)})(t0);BX.toast('Sweeping the integral from 0')});
}
var stage=$('#avatar-stage'),card=$('#avatar-card');
if(stage){
if(getComputedStyle(stage).position==='static')stage.style.position='relative';
var bub=d.createElement('div');bub.className='bx-bubble';stage.appendChild(bub);
var lines=['Hey! I build AI that actually ships.','Ask me about GoldenHour AI.','Try dragging the integral graph.','Press Ctrl K for secret commands.','Mauritius to India, one repo at a time.','Poke me again, I dare you.'],li=0,bt;
var say=function(m){bub.textContent=m;bub.classList.add('show');clearTimeout(bt);bt=setTimeout(function(){bub.classList.remove('show')},2600)};
var tgt=card||stage;
tgt.addEventListener('click',function(){say(lines[li++%lines.length]);BX.beep(600,.1)});
tgt.addEventListener('dblclick',function(){BX.nextAvatar();BX.confetti()});
}
if(!BX.reduce&&'IntersectionObserver' in w){
var chars='01<>/{}#%';
var scr=function(h){if(h.children.length)return;var o=h.textContent,t0=performance.now();(function s(n){var p=Math.min(1,(n-t0)/700),k=Math.floor(o.length*p),r=o.slice(0,k);for(var i=k;i<o.length;i++){r+=o.charAt(i)===' '?' ':chars.charAt(Math.floor(Math.random()*chars.length))}h.textContent=r;if(p<1)requestAnimationFrame(s);else h.textContent=o})(t0)};
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;io.unobserve(en.target);scr(en.target)})},{threshold:.6});
$$('h2').forEach(function(h){io.observe(h)});
}
})();
