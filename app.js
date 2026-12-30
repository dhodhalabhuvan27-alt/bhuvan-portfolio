/* Loader: runs the original engine (app-core.js) then the interactive upgrade layers. */
(function(){
  var l=document.createElement('link');l.rel='stylesheet';l.href='bx.css';document.head.appendChild(l);
  var q=['app-core.js','bx-core.js','bx-ui.js','bx-widgets.js'];
  function next(){var s=q.shift();if(!s)return;var e=document.createElement('script');e.src=s;e.onload=next;e.onerror=next;document.body.appendChild(e)}
  next();
})();
