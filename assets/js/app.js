/* CEDAR-58 · v1.0.1 */
(()=>{
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const inr=n=>'₹'+n.toLocaleString('en-IN');
const ic=(n,c='')=>`<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const ls={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const IMG='assets/img/products/';
const CATS={motivation:'Motivation',drops:'Limited Drops',minimal:'Minimal',attitude:'Attitude'};
const P=[
['doomsday-avengers-tee','Doomsday Saga Tee','drops',999,1299,'p01','Limited','A cinematic ensemble print on a heavyweight black tee. Made for fans of the saga.',1],
['doomsday-couple-tee','Scarlet x Doom Couple Tee','drops',999,1299,'p02','Limited','Matching back prints for two. Order a pair and wear the story together.'],
['doctor-doom-back-tee','Doom Emblem Back Print Tee','drops',999,1299,'p03','Limited','A bold crest graphic across the back. Clean front, loud back.'],
['doomsday-maroon-tee','Doomsday Maroon Oversized Tee','drops',999,1299,'p04','New','Relaxed oversized fit in deep maroon with a hooded-villain print.',1],
['doom-no-rivals-tee','Doom Has No Rivals Tee','drops',899,1199,'p05','Limited','Retro poster-style graphic in teal and black.'],
['time-is-cash-tee','Time Is Cash Tee','attitude',799,999,'p06','','Bottle-green tee with a vintage banknote and watch print.'],
['risk-regret-navy-tee','Risk Over Regret Navy Tee','motivation',799,999,'p07','','Navy tee with a loud red-and-white statement print.'],
['risk-better-tee','Risk Is Better Than Regret Tee','motivation',799,999,'p08','','Brush lettering with gold detail on soft black cotton.'],
['born-to-be-great-tee','Born To Be Great Tee','motivation',749,949,'p09','Bestseller','Sunshine yellow with chunky block lettering.'],
['you-are-enough-tee','You Are Enough Tee','minimal',749,949,'p10','','Quiet script and outline type on black. A reminder you can wear.'],
['act-my-age-tee','Act My Age Tee','attitude',749,949,'p11','','Charcoal tee with a tongue-in-cheek circular print.'],
['built-through-struggle-tee','Built Through Struggle Tee','motivation',799,999,'p12','Bestseller','Stacked block type with a yellow brush underline on black.',1],
['be-real-tee','Be Real Not Perfect Tee','minimal',749,949,'p13','','Cream tee with an outlined mirror-type print.'],
['never-argue-tee','I Never Argue Tee','attitude',699,899,'p14','','Minimal white print on black with a dry one-liner.'],
['mindset-over-everything-tee','Mindset Over Everything Tee','motivation',799,999,'p15','New','Black tee with an orange block and bold white type.',1],
['discipline-tee','Discipline Minimal Tee','minimal',749,949,'p16','New','Small spaced lettering on black. Understated on purpose.',1]
].map(a=>({id:a[0],name:a[1],cat:a[2],price:a[3],was:a[4],img:IMG+a[5]+'.jpg',tag:a[6],desc:a[7],feat:!!a[8]}));
const byId=id=>P.find(p=>p.id===id);
const SIZES=['S','M','L','XL','XXL'];
let cart=ls.get('c58cart',[]),wish=ls.get('c58wish',[]);
const saveCart=()=>{ls.set('c58cart',cart);paint()};
const count=()=>cart.reduce((a,b)=>a+b.qty,0);
const sub=()=>cart.reduce((a,b)=>a+b.qty*(byId(b.id)?.price||0),0);
const FREE=999,SHIP=79;
let tt;
function toast(m){let t=$('.tst');if(!t){t=document.createElement('div');t.className='tst';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2400)}
function add(id,size='M',qty=1,open=true){const l=cart.find(c=>c.id===id&&c.size===size);l?l.qty=Math.min(10,l.qty+qty):cart.push({id,size,qty});saveCart();const b=$('.bd');b&&(b.classList.remove('bump'),void b.offsetWidth,b.classList.add('bump'));open?openCart():toast('Added to cart')}
function card(p,i=0){const w=wish.includes(p.id);return `<article class="card" data-rv style="--i:${i%4}"><a class="im" href="product.html?id=${p.id}" aria-label="${p.name}"><img src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="500">${p.tag?`<span class="tg">${p.tag}</span>`:''}</a><button class="wl ${w?'on':''}" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${w}">${ic('heart')}</button><div class="meta"><div><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><div class="pr">${inr(p.price)}<s>${inr(p.was)}</s></div></div><button class="qa" data-add="${p.id}" aria-label="Quick add ${p.name}, size M">${ic('bag')}</button></div></article>`}
const fill=(sel,list)=>{const e=$(sel);if(e)e.innerHTML=list.map(card).join('')};
/* cart drawer */
function openCart(){document.body.classList.add('cart-open','lock');$('.cart').setAttribute('aria-hidden','false')}
function closeAll(){document.body.classList.remove('cart-open','nav-open','lock');$('.cart')?.setAttribute('aria-hidden','true')}
function paint(){const n=count();$$('.bd').forEach(b=>{b.textContent=n;b.hidden=!n});const b=$('#cb');if(!b)return;
 if(!cart.length){b.innerHTML=`<div class="ce">${ic('bag')}<p>Your cart is empty.</p><a class="btn dk" style="margin-top:16px" href="shop.html">Start shopping</a></div>`}
 else b.innerHTML=cart.map((c,k)=>{const p=byId(c.id);return `<div class="ci"><a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}"></a><div><h4>${p.name}</h4><small>Size ${c.size} · ${inr(p.price)}</small><div class="cr"><div class="qt"><button data-dec="${k}" aria-label="Decrease quantity">${ic('minus')}</button><b>${c.qty}</b><button data-inc="${k}" aria-label="Increase quantity">${ic('plus')}</button></div><b>${inr(p.price*c.qty)}</b><button class="rm" data-rm="${k}" aria-label="Remove ${p.name}">${ic('trash')}</button></div></div></div>`}).join('');
 const s=sub();$('#cs')&&($('#cs').textContent=inr(s));const left=Math.max(0,FREE-s);
 $('#ctxt')&&($('#ctxt').textContent=!cart.length?`Free shipping on orders above ${inr(FREE)}`:left?`Add ${inr(left)} more for free shipping`:'You unlocked free shipping');
 $('#cpg')&&($('#cpg').style.width=Math.min(100,s/FREE*100)+'%');$('#cgo')&&($('#cgo').style.display=cart.length?'':'none');$('.cf')&&($('.cf').style.display=cart.length?'':'none')}
document.addEventListener('click',e=>{const t=e.target.closest('[data-add],[data-inc],[data-dec],[data-rm],[data-wish],[data-open],[data-close],a[href]');if(!t)return;
 const d=t.dataset;
 if(d.add){add(d.add,'M',1)}
 else if(d.inc!==undefined){cart[d.inc].qty=Math.min(10,cart[d.inc].qty+1);saveCart()}
 else if(d.dec!==undefined){cart[d.dec].qty--;if(cart[d.dec].qty<1)cart.splice(d.dec,1);saveCart()}
 else if(d.rm!==undefined){cart.splice(d.rm,1);saveCart()}
 else if(d.wish){const i=wish.indexOf(d.wish);i<0?wish.push(d.wish):wish.splice(i,1);ls.set('c58wish',wish);t.classList.toggle('on',i<0);t.setAttribute('aria-pressed',i<0);toast(i<0?'Saved to wishlist':'Removed from wishlist');if(page==='shop'&&S.cat==='wishlist')renderShop()}
 else if(d.open==='cart')openCart();
 else if(d.open==='nav'){document.body.classList.add('nav-open','lock')}
 else if(d.close!==undefined)closeAll();
 else if(t.tagName==='A'){const h=t.getAttribute('href');if(h&&!h.startsWith('#')&&!t.target&&t.origin===location.origin&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();closeAll();document.body.classList.add('leaving');setTimeout(()=>location.href=t.href,220)}}
});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving')});
addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
const hd=$('#hd');const sc=()=>hd.classList.toggle('sc',scrollY>10);addEventListener('scroll',sc,{passive:true});sc();
/* reveal */
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12,rootMargin:'0px 0px -40px'}):null;
const reveal=()=>$$('[data-rv]:not(.in)').forEach(e=>io?io.observe(e):e.classList.add('in'));
const page=document.body.dataset.page;
/* hero slider */
const sl=$('.slides');
if(sl){const s=$$('.slide',sl),dots=$('.dots');let i=0,t;
 dots.innerHTML=s.map((_,k)=>`<button aria-label="Go to slide ${k+1}"></button>`).join('');
 const go=n=>{i=(n+s.length)%s.length;s.forEach((e,k)=>{e.classList.toggle('on',k===i);e.setAttribute('aria-hidden',k!==i)});$$('button',dots).forEach((b,k)=>b.classList.toggle('on',k===i));$('.cnt').textContent=`0${i+1} / 0${s.length}`};
 const run=()=>{clearInterval(t);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>go(i+1),6500)};
 dots.onclick=e=>{const k=$$('button',dots).indexOf(e.target.closest('button'));if(k>-1){go(k);run()}};
 $('.prev').onclick=()=>{go(i-1);run()};$('.next').onclick=()=>{go(i+1);run()};
 let x0=null;sl.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});sl.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>45){go(i+(dx<0?1:-1));run()}x0=null});
 $('.hero').addEventListener('mouseenter',()=>clearInterval(t));$('.hero').addEventListener('mouseleave',run);
 document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(t):run());go(0);run()}
/* pages */
fill('#featured',P.filter(p=>p.feat).slice(0,4));fill('#arrivals',P.slice().reverse().slice(0,8));
const S={cat:'all',q:'',sort:'f'};
function renderShop(){let l=P.filter(p=>(S.cat==='all'||(S.cat==='wishlist'?wish.includes(p.id):p.cat===S.cat))&&(!S.q||p.name.toLowerCase().includes(S.q)));
 if(S.sort==='l')l.sort((a,b)=>a.price-b.price);if(S.sort==='h')l.sort((a,b)=>b.price-a.price);
 $('#cn').textContent=`${l.length} ${l.length===1?'product':'products'}`;
 $('#shopgrid').innerHTML=l.length?l.map(card).join(''):`<div class="empty" style="grid-column:1/-1"><p>${S.cat==='wishlist'?'No saved items yet. Tap the heart on any tee.':'Nothing matches that search.'}</p><button class="btn dk" data-reset>Show all tees</button></div>`;
 $$('.chip').forEach(c=>{c.classList.toggle('on',c.dataset.c===S.cat)});reveal()}
if(page==='shop'){const u=new URLSearchParams(location.search);S.cat=u.get('cat')||'all';S.q=(u.get('q')||'').toLowerCase();
 $('#chips').innerHTML=[['all','All'],...Object.entries(CATS),['wishlist','Wishlist']].map(([k,v])=>`<button class="chip" data-c="${k}">${v}</button>`).join('');
 $('#chips').onclick=e=>{const c=e.target.closest('.chip');if(c){S.cat=c.dataset.c;renderShop()}};
 $('#q').value=S.q;$('#q').oninput=e=>{S.q=e.target.value.trim().toLowerCase();renderShop()};$('#so').onchange=e=>{S.sort=e.target.value;renderShop()};
 document.addEventListener('click',e=>{if(e.target.closest('[data-reset]')){S.cat='all';S.q='';$('#q').value='';renderShop()}});
 if(u.get('focus'))$('#q').focus();renderShop()}
if(page==='drops'){fill('#dropgrid',P.filter(p=>p.cat==='drops'));const end=new Date('2027-01-31T23:59:59+05:30');const tk=()=>{let d=Math.max(0,end-Date.now())/1000;const v=[d/86400,d%86400/3600,d%3600/60,d%60].map(n=>String(Math.floor(n)).padStart(2,'0'));$$('#cd b').forEach((b,k)=>b.textContent=v[k])};tk();setInterval(tk,1000)}
if(page==='product'){const p=byId(new URLSearchParams(location.search).get('id')),m=$('#pd');
 if(!p){m.innerHTML=`<div class="empty" style="grid-column:1/-1"><p>We couldn't find that tee.</p><a class="btn dk" href="shop.html">Back to shop</a></div>`}
 else{document.title=p.name+' · CEDAR-58';$('#cr').innerHTML=`<a href="index.html">Home</a> / <a href="shop.html?cat=${p.cat}">${CATS[p.cat]}</a> / ${p.name}`;
 m.innerHTML=`<div class="gal" id="gal"><img src="${p.img}" alt="${p.name}" width="800" height="1000">${p.tag?`<span class="tg">${p.tag}</span>`:''}</div><div class="pi"><div class="pr" style="font-size:.9rem;color:var(--g)">${CATS[p.cat]}</div><h1>${p.name}</h1><div class="pr">${inr(p.price)}<s>${inr(p.was)}</s> <span style="font-size:.8rem;color:#2a7a2a;margin-left:8px">Save ${Math.round((1-p.price/p.was)*100)}%</span></div><p class="d">${p.desc}</p>
 <div class="lb"><span>Size</span></div><div class="sz" role="radiogroup" aria-label="Size">${SIZES.map(s=>`<label><input type="radio" name="sz" value="${s}" ${s==='M'?'checked':''}><span>${s}</span></label>`).join('')}</div>
 <div class="buy"><div class="qt"><button id="mn" aria-label="Decrease">${ic('minus')}</button><b id="qv">1</b><button id="pl" aria-label="Increase">${ic('plus')}</button></div><button class="btn dk" id="atc">Add to cart ${ic('arrow')}</button><button class="btn" id="bn">Buy now</button></div>
 <div class="acc"><details open><summary>Details</summary><div class="bd2">Premium fabric, printed on demand just for you. Machine wash cold, inside out. Colors and prints may vary slightly from screen.</div></details><details><summary>Size guide</summary><div class="bd2"><table><tr><th>Size</th><th>Chest (in)</th><th>Length (in)</th></tr><tr><td>S</td><td>38</td><td>27</td></tr><tr><td>M</td><td>40</td><td>28</td></tr><tr><td>L</td><td>42</td><td>29</td></tr><tr><td>XL</td><td>44</td><td>30</td></tr><tr><td>XXL</td><td>46</td><td>31</td></tr></table></div></details><details><summary>Shipping and returns</summary><div class="bd2">Free shipping above ${inr(FREE)}, otherwise ${inr(SHIP)}. Print on demand orders ship in 4 to 7 days. Demo store: policies are placeholders.</div></details></div></div>
 <div class="sticky" id="stk"><div><b>${inr(p.price)}</b><br><small style="color:var(--g)">${p.name}</small></div><button class="btn dk" id="atc2">Add to cart</button></div>`;
 let q=1;const sz=()=>$('input[name=sz]:checked').value;
 $('#mn').onclick=()=>$('#qv').textContent=q=Math.max(1,q-1);$('#pl').onclick=()=>$('#qv').textContent=q=Math.min(10,q+1);
 $('#atc').onclick=()=>add(p.id,sz(),q);$('#atc2').onclick=()=>add(p.id,sz(),q);$('#bn').onclick=()=>{add(p.id,sz(),q,false);location.href='checkout.html'};
 const g=$('#gal');g.onmousemove=e=>{const r=g.getBoundingClientRect();g.firstElementChild.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`};g.onclick=()=>g.classList.toggle('z');g.onmouseleave=()=>g.classList.remove('z');
 const stk=$('#stk'),b=$('#atc');new IntersectionObserver(([x])=>stk.classList.toggle('show',!x.isIntersecting&&x.boundingClientRect.top<0)).observe(b);
 fill('#related',P.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(P.filter(x=>x.cat!==p.cat)).slice(0,4))}}
if(page==='checkout'){const sm=$('#sum'),f=$('#cof');
 const tot=()=>{const s=sub(),sh=s>=FREE||!s?0:SHIP;return{s,sh,t:s+sh}};
 const draw=()=>{if(!cart.length){$('#cobox').innerHTML=`<div class="empty"><p>Your cart is empty.</p><a class="btn dk" href="shop.html">Browse the shop</a></div>`;return}
  const T=tot();sm.innerHTML=cart.map(c=>{const p=byId(c.id);return `<div class="sl"><img src="${p.img}" alt=""><div><b>${p.name}</b><br><small>Size ${c.size} · Qty ${c.qty}</small></div><b>${inr(p.price*c.qty)}</b></div>`}).join('')+`<div class="sm" style="margin-top:12px"><span>Subtotal</span><span>${inr(T.s)}</span></div><div class="sm"><span>Shipping</span><span>${T.sh?inr(T.sh):'Free'}</span></div><div class="sm t"><span>Total</span><span>${inr(T.t)}</span></div>`};draw();
 f&&f.addEventListener('submit',e=>{e.preventDefault();const T=tot(),id='C58-'+Math.random().toString(36).slice(2,8).toUpperCase(),nm=f.name.value.split(' ')[0];cart=[];saveCart();
  $('#cobox').innerHTML=`<div class="ok">${ic('check')}<h2>Order placed</h2><p>Thanks, ${nm}. Your order <b>${id}</b> for ${inr(T.t)} is confirmed. This is a demo, so no payment was taken and nothing will ship.</p><a class="btn dk" href="shop.html">Keep shopping</a></div>`;scrollTo({top:0,behavior:'smooth'})})}
$$('[data-demo]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();toast(f.dataset.demo);f.reset()}));
$$('.track').forEach(t=>{const h=t.closest('.wrap')?.querySelector('.sh');if(!h)return;const lk=$('.lk',h),rt=document.createElement('div');rt.className='rt';
 const nv=document.createElement('div');nv.className='tnav';nv.innerHTML=`<button aria-label="Scroll left">${ic('prev')}</button><button aria-label="Scroll right">${ic('arrow')}</button>`;
 lk?(lk.replaceWith(rt),rt.append(lk,nv)):h.append(nv);
 const [a,b]=$$('button',nv),st=()=>{a.disabled=t.scrollLeft<4;b.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4};
 const by=d=>t.scrollBy({left:d*Math.max(240,t.clientWidth*.8),behavior:'smooth'});a.onclick=()=>by(-1);b.onclick=()=>by(1);
 t.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st();setTimeout(st,400)});
paint();reveal();
})();
