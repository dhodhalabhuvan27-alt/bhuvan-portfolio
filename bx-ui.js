(function(){'use strict';
var d=document,w=window,BX=w.BX;if(!BX)return;
var $=BX.$,$$=BX.$$;
var secs=$$('.nav-links a').map(function(a){return d.querySelector(a.getAttribute('href'))}).filter(Boolean);
function go(s){s.scrollIntoView({behavior:'smooth'})}
function top(){w.scrollTo({top:0,behavior:'smooth'})}
var modes=['cel','cartoon','original'],mi=0;
BX.nextAvatar=function(){mi=(mi+1)%3;var b=$('.switch-btn[data-mode='+modes[mi]+']');if(b)b.click()};
var hues=[0,70,-45,150],names=['Cyan','Violet','Emerald','Sunset'],hi=0;
BX.nextTheme=function(){hi=(hi+1)%4;var c=$('#scene-canvas');if(c)c.style.filter='hue-rotate('+hues[hi]+'deg)';BX.toast('Accent: '+names[hi]);BX.beep(660,.15)};
var pal=BX.mk('div','bx-pal'),box=d.createElement('div');box.className='bx-box';pal.appendChild(box);
var inp=d.createElement('input');inp.placeholder='Type a command...';
var ul=d.createElement('ul');box.appendChild(inp);box.appendChild(ul);
var acts=[],sel=0,shown=[];
function add(l,f){acts.push({l:l,f:f})}
secs.forEach(function(s){add('Go to '+s.id.charAt(0).toUpperCase()+s.id.slice(1),function(){go(s)})});
add('Toggle 3D orbit mode',function(){var b=$('#dock-orbit');if(b)b.click()});
modes.forEach(function(m){add('Avatar style: '+m,function(){var b=$('.switch-btn[data-mode='+m+']');if(b)b.click()})});
add('Next accent colour',BX.nextTheme);
add('Toggle sound',BX.toggleSound);
add('Party mode',BX.party);
add('Confetti',BX.confetti);
add('Show keyboard shortcuts',function(){hp.classList.add('open')});
add('Back to top',top);
$$('.contact-tile[data-copy]').forEach(function(t){add('Copy: '+t.dataset.copy,function(){t.click()})});
function render(){var q=inp.value.toLowerCase();shown=acts.filter(function(a){return a.l.toLowerCase().indexOf(q)>-1});sel=Math.min(sel,Math.max(0,shown.length-1));ul.innerHTML='';shown.forEach(function(a,i){var li=d.createElement('li');li.textContent=a.l;if(i===sel)li.className='sel';li.onclick=function(){run(i)};ul.appendChild(li)})}
function run(i){var a=shown[i];closePal();if(a)setTimeout(a.f,60)}
function openPal(){pal.classList.add('open');inp.value='';sel=0;render();inp.focus()}
function closePal(){pal.classList.remove('open')}
inp.addEventListener('input',function(){sel=0;render()});
inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){sel=Math.min(shown.length-1,sel+1);render();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);render();e.preventDefault()}else if(e.key==='Enter')run(sel);else if(e.key==='Escape')closePal();e.stopPropagation()});
pal.addEventListener('mousedown',function(e){if(e.target===pal)closePal()});
var hp=BX.mk('div','bx-pal','<div class=bx-box><div class=bx-help><b>Ctrl K</b> or <b>/</b> command palette<br><b>1-9</b> jump to a section<br><b>O</b> 3D orbit mode<br><b>A</b> next avatar style<br><b>T</b> next accent colour<br><b>M</b> sound on or off<br><b>P</b> party mode<br><b>C</b> confetti<br><b>G</b> back to top<br><b>Esc</b> close<br>Drag or double click the integral graph. Click the avatar. Try the Konami code.</div></div>');
hp.addEventListener('mousedown',function(){hp.classList.remove('open')});
var kon=['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','b','a'],ki=0;
w.addEventListener('keydown',function(e){var tg=e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA')return;var k=e.key.toLowerCase();
if((e.ctrlKey||e.metaKey)&&k==='k'){e.preventDefault();openPal();return}
if(e.ctrlKey||e.metaKey||e.altKey)return;
if(k===kon[ki]){ki++;if(ki===kon.length){ki=0;BX.party();BX.toast('Konami unlocked!')}}else{ki=k===kon[0]?1:0}
if(k==='escape'){closePal();hp.classList.remove('open')}
else if(k==='/'){e.preventDefault();openPal()}
else if(k==='?'){hp.classList.add('open')}
else if(k==='o'){var b=$('#dock-orbit');if(b)b.click()}
else if(k==='a')BX.nextAvatar();
else if(k==='t')BX.nextTheme();
else if(k==='m')BX.toggleSound();
else if(k==='p')BX.party();
else if(k==='c')BX.confetti();
else if(k==='g')top();
else if(/^[1-9]$/.test(k)){var s=secs[+k-1];if(s)go(s)}});
var dn=BX.mk('nav','bx-dots');
var dbs=secs.map(function(s){var b=d.createElement('button');b.title=s.id;b.setAttribute('aria-label','Go to '+s.id);b.onclick=function(){go(s)};dn.appendChild(b);return b});
var tb=BX.mk('button','bx-top','&#8679;');tb.setAttribute('aria-label','Back to top');tb.onclick=top;
function onScroll(){var y=w.scrollY+w.innerHeight*.4,ci=0;secs.forEach(function(s,i){if(s.offsetTop<=y)ci=i});dbs.forEach(function(b,i){b.classList.toggle('on',i===ci)});tb.classList.toggle('show',w.scrollY>600)}
w.addEventListener('scroll',onScroll,{passive:true});onScroll();
setTimeout(function(){var h=new Date().getHours();BX.toast((h<12?'Good morning':h<18?'Good afternoon':'Good evening')+'! Press Ctrl K or ? to explore.')},2000);
var it;function rearm(){clearTimeout(it);it=setTimeout(function(){BX.toast('Psst, try Explore 3D, or press O.')},30000)}
['mousemove','keydown','scroll','touchstart'].forEach(function(ev){w.addEventListener(ev,rearm,{passive:true})});rearm();
})();
