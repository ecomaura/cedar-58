(()=>{
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(){try{return JSON.parse(localStorage.getItem('c58wish'))||[]}catch(e){return[]}},set(v){try{localStorage.setItem('c58wish',JSON.stringify(v))}catch(e){}}};
const open=c=>{document.body.classList.add(c,'lock');if(c==='cart-open')$('.cart').setAttribute('aria-hidden','false')};
const close=()=>{document.body.classList.remove('cart-open','nav-open','lock');$('.cart')?.setAttribute('aria-hidden','true')};
async function refresh(){const h=await (await fetch(theme.root+'?section_id=cart-drawer')).text();const d=new DOMParser().parseFromString(h,'text/html');$('.cart').innerHTML=$('.cart',d).innerHTML;
 const c=await (await fetch(theme.cart+'.js')).json();$$('.bd').forEach(b=>{b.textContent=c.item_count;b.hidden=!c.item_count})}
function toast(m){let t=$('.tst');if(!t){t=document.createElement('div');t.className='tst';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2800)}
async function post(url,body){const r=await fetch(url,{method:'POST',headers:{Accept:'application/json'},body});if(!r.ok){const e=await r.json().catch(()=>({}));toast(e.description||'Could not update the cart. Try again.');return false}return true}
const paintWish=()=>{const w=store.get();$$('[data-wish]').forEach(b=>{const on=w.includes(b.dataset.wish);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
document.addEventListener('click',async e=>{const t=e.target.closest('[data-open],[data-close],[data-line],[data-wish],[data-step],[data-thumb],#bn');if(!t)return;const d=t.dataset;
 if(d.open){e.preventDefault();open(d.open+'-open')}
 else if(d.close!==undefined)close();
 else if(d.line){const f=new FormData();f.append('line',d.line);f.append('quantity',d.qty);if(await post(theme.cartChange+'.js',f)){$('#cart-page')?location.reload():refresh()}}
 else if(d.wish){const w=store.get(),i=w.indexOf(d.wish);i<0?w.push(d.wish):w.splice(i,1);store.set(w);paintWish();toast(i<0?'Saved to wishlist':'Removed from wishlist')}
 else if(d.step){const q=$('#pf [name=quantity]');q.value=Math.max(1,+q.value+ +d.step);$('#qv').textContent=q.value}
 else if(d.thumb){const m=$('#main-img');m.removeAttribute('srcset');m.src=d.thumb}
 else if(t.id==='bn'){if(await post(theme.cartAdd+'.js',new FormData($('#pf'))))location.href=theme.root.replace(/\/$/,'')+'/checkout'}
});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
/* product form */
const pf=$('#pf');
if(pf){const vs=JSON.parse($('#variants').textContent),money=c=>new Intl.NumberFormat('en-IN',{style:'currency',currency:window.Shopify?.currency?.active||'INR',maximumFractionDigits:c%100?2:0}).format(c/100);
 pf.addEventListener('change',()=>{const picked=$$('[data-opt]',pf).map(g=>$('input:checked',g)?.value);const v=vs.find(v=>v.options.every((o,i)=>o===picked[i]));
  $('[name=id]',pf).value=v?v.id:'';const a=$('#atc'),ok=v&&v.available;a.disabled=$('#bn').disabled=!ok;a.textContent=ok?'Add to cart':v?'Sold out':'Unavailable';
  if(v){$('#price').textContent=money(v.price);if(v.compare_at_price>v.price){const s=document.createElement('s');s.textContent=money(v.compare_at_price);$('#price').append(s)}
   if(v.featured_image){const m=$('#main-img');m.removeAttribute('srcset');m.src=v.featured_image.src}}});
 pf.addEventListener('submit',async e=>{e.preventDefault();if(await post(theme.cartAdd+'.js',new FormData(pf))){await refresh();open('cart-open')}})}
$('[data-sort]')?.addEventListener('change',e=>{const u=new URL(location);u.searchParams.set('sort_by',e.target.value);u.searchParams.delete('page');location=u});
const cd=$('[data-end]');if(cd){const end=Date.parse(cd.dataset.end);const tick=()=>{const d=Math.max(0,end-Date.now())/1000||0;[d/86400,d%86400/3600,d%3600/60,d%60].forEach((n,k)=>$$('b',cd)[k].textContent=String(Math.floor(n)).padStart(2,'0'))};tick();setInterval(tick,1000)}
const wl=$('#wishlist');if(wl){Promise.all(store.get().map(h=>fetch(theme.root+'products/'+encodeURIComponent(h)+'?view=card').then(r=>r.ok?r.text():'').catch(()=>''))).then(a=>{wl.innerHTML=a.join('');$('#wish-empty').hidden=!!wl.children.length;paintWish()})}
const hd=$('#hd');if(hd){const sc=()=>hd.classList.toggle('sc',scrollY>10);addEventListener('scroll',sc,{passive:true});sc()}
/* hero slider */
const sl=$('.slides');
if(sl&&$('.dots')){const s=$$('.slide',sl),dots=$('.dots');let i=0,t;
 dots.innerHTML=s.map((_,k)=>`<button aria-label="Go to slide ${k+1}"></button>`).join('');
 const go=n=>{i=(n+s.length)%s.length;s.forEach((e,k)=>{e.classList.toggle('on',k===i);e.setAttribute('aria-hidden',k!==i)});$$('button',dots).forEach((b,k)=>b.classList.toggle('on',k===i));$('.cnt').textContent=`0${i+1} / 0${s.length}`};
 const run=()=>{clearInterval(t);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>go(i+1),6500)};
 dots.onclick=e=>{const k=$$('button',dots).indexOf(e.target.closest('button'));if(k>-1){go(k);run()}};
 $('.prev').onclick=()=>{go(i-1);run()};$('.next').onclick=()=>{go(i+1);run()};
 let x0=null;sl.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});sl.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>45){go(i+(dx<0?1:-1));run()}x0=null});
 $('.hero').addEventListener('mouseenter',()=>clearInterval(t));$('.hero').addEventListener('mouseleave',run);
 document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(t):run());go(0);run()}
$$('.track').forEach(t=>{const h=t.closest('.wrap')?.querySelector('.sh');if(!h)return;const n=document.createElement('div');n.className='tnav';
 [['prev','Scroll left',-1],['arrow','Scroll right',1]].forEach(([i,l,d])=>{const b=document.createElement('button');b.setAttribute('aria-label',l);b.innerHTML=`<svg class="i" aria-hidden="true"><use href="#i-${i}"/></svg>`;b.onclick=()=>t.scrollBy({left:d*Math.max(240,t.clientWidth*.8),behavior:'smooth'});n.append(b)});h.append(n)});
paintWish();
})();
