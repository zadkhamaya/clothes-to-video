// Outfit picker, clip playback and the reel's play button
(()=>{
const D={cobalt:["Cobalt","Satin slip dress under an open satin shirt"],emerald:["Emerald","Patent trench over a turtleneck, with knee boots"],lilac:["Lilac","Tiered organza dress"],ink:["Ink","Bow minidress under a long coat"],rust:["Rust","Oversized double-breasted suit over a ribbed high-neck top"],butter:["Butter","Fluffy cardigan and a pleated satin skirt"]},$=i=>document.getElementById(i),tabs=[...document.querySelectorAll('.tabs button')];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let seen=false;
const go=()=>{if(seen)$('reel').pause();if(seen&&!still)$('lv').play().catch(()=>{})};
const show=k=>{tabs.forEach(b=>{const on=b.dataset.k===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
 $('lg').src='assets/g-'+k+'.jpg';$('lg').alt='Clothing picture: '+D[k][1];$('ls').src='assets/s-'+k+'.jpg';$('ls').alt='The model wearing it: '+D[k][1];
 $('lv').poster='assets/p-'+k+'.jpg';$('lv').src='assets/v-'+k+'.mp4';$('ld').textContent=D[k][1]+'.';$('look').setAttribute('aria-labelledby','t-'+k);go()};
tabs.forEach(b=>{b.onclick=()=>show(b.dataset.k);b.onkeydown=e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(!s)return;const v=tabs.filter(t=>t.offsetParent),n=v[(v.indexOf(b)+s+v.length)%v.length];n.focus();show(n.dataset.k)}});
document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',()=>show(a.dataset.go)));
new IntersectionObserver(es=>{seen=es[0].isIntersecting;seen?go():$('lv').pause()},{threshold:.25}).observe($('look'));
$('lv').onclick=()=>$('lv').paused?$('lv').play():$('lv').pause();
$('reel-play').onclick=()=>{$('reel-play').hidden=true;$('reel').controls=true;$('reel').play().catch(()=>{});$('reel').focus()};
show('cobalt');
})();
