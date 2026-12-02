(function(){if(window.__creaHdBoot)return;window.__creaHdBoot=1;var KEY='services';
var BASE='a.wa[href*="[number]"]{display:none}.nav .links a,.shop,button,.btn,a{transition:color .3s ease,background-color .3s ease,border-color .3s ease,transform .3s ease,box-shadow .3s ease}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:2px solid #B8923A;outline-offset:3px}';
/* header: two states. A = top of page (96px, centred full lockup). B = scrolled (64px, emblem far left, left nav slides beside it). */
var HCSS=[
'html{scroll-padding-top:64px}',
'html body{--nav-h:96px!important}',
'html body .nav{display:none!important}',
'html body #crea-hero{box-sizing:content-box;padding-top:var(--nav-h,96px)}',
'.hd{--hd-h:96px;--hd-logo:60px;--hd-pad:44px;--hd-gap:40px;--hd-fs:16px;--ease:cubic-bezier(.22,1,.36,1);--logo-shift:0px;--nav-shift:80px;position:fixed;top:0;left:0;right:0;z-index:100;height:var(--hd-h);background:#FFFFFF;border-bottom:1px solid rgba(26,26,71,.08);box-shadow:0 4px 20px rgba(26,26,71,0);box-sizing:border-box;font-family:var(--font-sans);transition:height .4s var(--ease),box-shadow .4s var(--ease)}',
'.hd.sm{--hd-h:64px;box-shadow:0 4px 20px rgba(26,26,71,.06)}',
'.hd-in{position:relative;height:100%;display:flex;align-items:center;justify-content:space-between;padding:0 var(--hd-pad);box-sizing:border-box}',
'.hd-tg{position:absolute;opacity:0;pointer-events:none;width:1px;height:1px}',
/* logo: sized for state A (60px), moved by transform only */
'.hd-logo{position:absolute;left:0;right:0;top:0;bottom:0;display:block;line-height:0;pointer-events:none}',
'.hd .hd-logo:focus-visible{outline:none}',
'.hd-c,.hd-s{position:absolute;top:0;bottom:0;margin-top:auto;margin-bottom:auto;display:block}',
'.hd-c{height:var(--hd-logo);aspect-ratio:680/255;left:50%;margin-left:calc(var(--hd-logo)*-1.3333);opacity:1;visibility:visible;pointer-events:auto;transition:opacity .35s ease .1s}',
'.hd.sm .hd-c{opacity:0;visibility:hidden;pointer-events:none;transition:opacity .25s ease,visibility 0s linear .25s}',
'.hd-s{left:var(--hd-pad);height:48px;width:54px;overflow:hidden;opacity:0;visibility:hidden;pointer-events:none;transform-origin:40% 50%;transition:opacity .2s ease,visibility 0s linear .2s,transform .3s ease}',
'.hd.sm .hd-s{opacity:1;visibility:visible;pointer-events:auto;transition:opacity .35s ease .1s,visibility 0s,transform .3s ease}',
'.hd-em,.hd-wm{position:absolute;left:0;top:0;width:100%;height:100%;display:block}',
'.hd-em img,.hd-wm img{display:block;width:100%;height:100%;max-width:none}',
'.hd-em{clip-path:inset(0 57.94% 0 0)}',
'.hd-wm{clip-path:inset(0 0 0 42.06%)}',
'.hd-s .hd-em{width:128px;height:48px}',
'.hd.sm .hd-logo:hover .hd-s{transform:scale(1.05)}',
'.hd-logo:focus-visible .hd-c{outline:2px solid #B8852F;outline-offset:4px}',
'.hd.sm .hd-logo:focus-visible .hd-s{outline:2px solid #B8852F;outline-offset:4px}',
/* navs */
'.hd-lc,.hd-r{display:flex;align-items:center;gap:var(--hd-gap);min-width:0}',
'.hd-lc,.hd-r{position:relative;z-index:1}',
'.hd-lc{transform:translateX(0);transition:transform .4s var(--ease)}',
'.hd.sm .hd-lc{transform:translateX(var(--nav-shift))}',
'.hd-l{display:flex;align-items:center;gap:var(--hd-gap)}',
'.hd-nt,.hd-nt *,.hd-nt *::after{transition:none!important}',
'.hd-l a,.hd-r a,.hd-m a{color:#1A1A47;text-decoration:none;font-size:var(--hd-fs);font-weight:500;letter-spacing:.02em;line-height:1;white-space:nowrap;position:relative;text-transform:none;transition:color .3s ease}',
'.hd-lk::after{content:"";position:absolute;left:0;bottom:-8px;width:24px;height:2px;background:#B8852F;transform:scaleX(0);transform-origin:left;transition:transform .3s ease}',
'.hd-lk:hover,.hd-lk.on:hover{color:#8F6420}',
'.hd-lk:hover::after,.hd-lk.on::after{transform:scaleX(1)}',
'.hd-loc{font-size:15px;color:#5A5A6E;white-space:nowrap;cursor:default}',
'.hd-shop{display:inline-flex;align-items:center;gap:10px}',
'.hd-shop svg{width:22px;height:22px;color:#B8852F;flex:none;transition:color .3s ease}',
'.hd-shop:hover,.hd-shop:hover svg{color:#8F6420}',
'.hd a:focus-visible,.hd label:focus-visible{outline:2px solid #B8852F;outline-offset:4px}',
'.hd-burger,.hd-x{display:none;width:44px;height:44px;align-items:center;justify-content:center;cursor:pointer;color:#1A1A47}',
'.hd-burger svg,.hd-x svg{width:26px;height:26px}',
'.hd-m{display:none}',
'@media (min-width:1025px){.hd-tg{display:none}}',
'@media (max-width:1439px){.hd{--hd-pad:40px;--hd-gap:32px}}',
'@media (max-width:1280px){.hd{--hd-pad:32px;--hd-gap:28px;--hd-fs:15px}}',
'@media (max-width:1180px){.hd-loc{display:none}}',
/* 1024 and below: no logo movement, logo stays centred, hamburger left, bag right */
'@media (max-width:1024px){html body{--nav-h:72px!important}.hd{--hd-h:72px;--hd-logo:48px}.hd.sm{--hd-h:60px;--hd-logo:40px}',
'.hd-s{display:none}.hd-c,.hd.sm .hd-c{left:50%;margin-left:0;transform:translateX(-50%);opacity:1;visibility:visible;pointer-events:auto;transition:height .4s var(--ease)}',
'.hd-lc,.hd.sm .hd-lc{transform:none}',
'.hd .hd-r a.hd-lk{transform:none}',
'.hd-l,.hd-r .hd-lk,.hd-shop span{display:none}.hd-burger{display:flex}.hd-r{gap:0}',
'.hd-tg:checked~.hd-m{display:flex;position:fixed;top:0;left:0;right:0;bottom:0;z-index:101;background:#FFFFFF;flex-direction:column;align-items:center;justify-content:center;gap:24px}',
'.hd-m a{font-size:22px;color:#1A1A47;padding-bottom:10px}.hd-m a.on::after{content:"";position:absolute;left:50%;margin-left:-12px;bottom:0;width:24px;height:2px;background:#B8852F}',
'.hd-x{display:flex;position:absolute;top:14px;right:var(--hd-pad)}}',
'@media (max-width:768px){.hd{--hd-pad:20px}}',
/* 480: 60px (56 scrolled), emblem 36px, no tagline */
'@media (max-width:480px){html body{--nav-h:60px!important}.hd{--hd-h:60px;--hd-logo:36px;--hd-pad:16px}.hd.sm{--hd-h:56px;--hd-logo:36px}.hd-wm{clip-path:inset(0 0 36.5% 42.06%)}}',
'@media (prefers-reduced-motion:reduce){.hd,.hd *,.hd *::after{transition:none!important}}'
].join('');
var ITEMS=[['Home','index.html','home'],['Our Works','works.html','works'],['Services','services.html','services'],['Enquiry','enquiry.html','enquiry']];
var bag='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
var XI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>';
var BI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
function lk(i){var on=ITEMS[i][2]===KEY;return '<a class="hd-lk'+(on?' on':'')+'" href="'+ITEMS[i][1]+'"'+(on?' aria-current="page"':'')+'>'+ITEMS[i][0]+'</a>';}
function calc(d){try{var hd=d.getElementById('hd');if(!hd)return;var w=d.defaultView;var lg=hd.querySelector('.hd-logo');
 var pad=parseFloat(w.getComputedStyle(hd).getPropertyValue('--hd-pad'))||44;
 var shift=hd.clientWidth/2-pad-lg.offsetWidth/2;
 hd.style.setProperty('--logo-shift',Math.max(0,Math.round(shift*100)/100)+'px');
 hd.style.setProperty('--nav-shift',Math.round(48*254/255+40)+'px');}catch(e){}}
function sync(d){try{var hd=d.getElementById('hd');if(!hd)return;var y=d.defaultView.scrollY||d.documentElement.scrollTop||0;var on=hd.classList.contains('sm');
 if(!on&&y>40)hd.classList.add('sm');else if(on&&y<10)hd.classList.remove('sm');}catch(e){}}
function hdPatch(d){try{var old=d.querySelector('.nav');if(!old||d.getElementById('hd'))return;
 var im=d.querySelector('.nav-logo img');var src=im?im.src:'assets/crea-logo-full.png';
 var html='<header class="hd hd-nt" id="hd"><input type="checkbox" id="hd-tg" class="hd-tg" aria-label="Menu"><div class="hd-in">'
 +'<a class="hd-logo" href="index.html" aria-label="CREA home"><span class="hd-c" aria-hidden="true"><span class="hd-em"><img src="'+src+'" alt=""></span><span class="hd-wm"><img src="'+src+'" alt=""></span></span><span class="hd-s" aria-hidden="true"><span class="hd-em"><img src="'+src+'" alt=""></span></span></a>'
 +'<div class="hd-lc"><label class="hd-burger" for="hd-tg" aria-label="Open menu">'+BI+'</label><nav class="hd-l" aria-label="Primary">'+lk(0)+lk(1)+lk(2)+'</nav></div>'
 +'<div class="hd-r">'+lk(3)+'<span class="hd-loc">Since 1954 · Vellore</span><a class="hd-shop" href="shop.html" aria-label="Shop online"><span>Shop online</span>'+bag+'</a></div></div>'
 +'<div class="hd-m"><label class="hd-x" for="hd-tg" aria-label="Close menu">'+XI+'</label>'+lk(0)+lk(1)+lk(2)+lk(3)+'<a class="hd-shop" href="shop.html">Shop online '+bag+'</a></div></header>';
 var st=d.createElement('style');st.id='crea-hd-css';st.textContent=HCSS;d.head.appendChild(st);
 old.insertAdjacentHTML('beforebegin',html);old.style.setProperty('display','none','important');
 calc(d);sync(d);
 setTimeout(function(){var h=d.getElementById('hd');if(h)h.classList.remove('hd-nt');},120);
}catch(e){}}
function bind(w,d){if(w.__creaHdScroll)return;w.__creaHdScroll=1;
 w.addEventListener('scroll',function(){sync(d)},{passive:true});
 w.addEventListener('resize',function(){calc(d)});}
function patch(){try{var d=document;if(!d||!d.head||!d.body)return;hdPatch(d);calc(d);sync(d);bind(window,d);
 if(!d.getElementById('crea-patch')){var st=d.createElement('style');st.id='crea-patch';st.textContent=BASE;d.head.appendChild(st);}
 d.querySelectorAll('a.wa[href*="[number]"]').forEach(function(a){a.hidden=true});
 d.querySelectorAll('img:not([alt])').forEach(function(i){i.alt=''});}catch(e){}}
var run=function(){patch()};run();document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);[200,600,1200,2500,5000].forEach(function(ms){setTimeout(run,ms)});})();
