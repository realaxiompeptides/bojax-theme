(() => {
 const root = () => window.Shopify?.routes?.root || '/';
 function updateSale() {
  const end = Date.parse(document.body.dataset.saleDeadline), now = Date.now();
  const on = document.body.dataset.saleEnabled === 'true' && Number.isFinite(end) && end > now;
  const remaining = Math.max(0,Math.floor((end-now)/1000)), pad=x=>String(x).padStart(2,'0');
  document.querySelectorAll('[data-sale-only]').forEach(el=>el.hidden=!on);
  document.querySelectorAll('[data-sale-fallback]').forEach(el=>el.hidden=on);
  if (!on) return;
  const values={hours:Math.floor(remaining/3600),minutes:Math.floor(remaining%3600/60),seconds:remaining%60};
  Object.entries(values).forEach(([key,value])=>document.querySelectorAll('[data-'+key+']').forEach(el=>el.textContent=pad(value)));
  
 }
 function closeMenu(){const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.mobile-menu');if(toggle&&menu){toggle.setAttribute('aria-expanded','false');menu.hidden=true;}}
 function syncSticky(){const sticky=document.querySelector('[data-sticky-purchase]'),hero=document.querySelector('.hero'),offer=document.getElementById('offer');if(!sticky||!hero||!offer)return;sticky.hidden=!(window.innerWidth<=760&&hero.getBoundingClientRect().bottom<0&&offer.getBoundingClientRect().top>window.innerHeight*.65);document.body.classList.toggle('sticky-visible',!sticky.hidden);}
 document.addEventListener('click',event=>{const pause=event.target.closest('.announcement-pause');if(pause){const track=pause.closest('.announcement').querySelector('[data-marquee]');const paused=pause.getAttribute('aria-pressed')==='true';pause.setAttribute('aria-pressed',String(!paused));pause.setAttribute('aria-label',paused?'Pause announcement':'Play announcement');track.classList.toggle('is-paused',!paused);pause.querySelector('[data-pause-icon]').hidden=!paused;pause.querySelector('[data-play-icon]').hidden=paused;return;}const toggle=event.target.closest('.menu-toggle');if(toggle){const menu=document.getElementById(toggle.getAttribute('aria-controls'));if(!menu)return;const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));menu.hidden=open;}else if(event.target.closest('.mobile-menu a')||!event.target.closest('.site-header'))closeMenu();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
 document.addEventListener('submit',async event=>{const form=event.target.closest('.bojax-buy-form');if(!form)return;event.preventDefault();const button=form.querySelector('button[type="submit"]'),error=form.querySelector('.form-error');button.disabled=true;button.setAttribute('aria-busy','true');error.hidden=true;try{const response=await fetch(root()+'cart/add.js',{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});const result=await response.json();if(!response.ok)throw new Error(result.description||'Unable to add course to cart.');window.location.assign(root()+'checkout');}catch(e){error.textContent=e.message||'Could not continue. Please try again.';error.hidden=false;button.disabled=false;button.removeAttribute('aria-busy');}});
 document.addEventListener('change', event=>{if(!event.target.matches('[data-product-variant]'))return;const select=event.target,option=select.selectedOptions[0],container=select.closest('.product-info');if(!container||!option)return;container.querySelector('[data-variant-price]').textContent=option.dataset.price;const compare=container.querySelector('[data-variant-compare]');compare.textContent=option.dataset.compare;compare.hidden=!option.dataset.compare;const button=container.querySelector('[data-product-submit]');button.disabled=option.dataset.available!=='true';button.textContent=button.disabled?'Sold out':'Add to cart';});
 updateSale();setInterval(updateSale,1000);syncSticky();
 window.addEventListener('scroll',syncSticky,{passive:true});window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();syncSticky();},{passive:true});
 document.addEventListener('shopify:section:load',()=>{updateSale();syncSticky();});
})();
