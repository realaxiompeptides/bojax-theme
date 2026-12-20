(() => {
 const root = () => window.Shopify?.routes?.root || '/';
 const startedAt=(()=>{const key='bojaxFocusTimerStartV26';try{const now=Date.now(),stored=Number(localStorage.getItem(key));if(stored>0&&stored<=now)return stored;localStorage.setItem(key,String(now));return now;}catch(e){return Date.now();}})();
 function updateCycle(){
  const timers=document.querySelectorAll('[data-cycle-timer]');if(!timers.length)return;
  const minutes=Number(document.body.dataset.cycleMinutes)||120,period=Math.max(60,minutes*60)*1000;
  const elapsed=((Date.now()-startedAt)%period+period)%period;
  const remaining=Math.ceil((period-elapsed)/1000),pad=x=>String(x).padStart(2,'0');
  const values={hours:Math.floor(remaining/3600),minutes:Math.floor(remaining%3600/60),seconds:remaining%60};
  timers.forEach(timer=>{Object.entries(values).forEach(([key,value])=>{const el=timer.querySelector('[data-'+key+']');if(el)el.textContent=pad(value);});});
 }
 document.addEventListener('click',e=>{const toggle=e.target.closest('[data-review-toggle]');if(!toggle)return;const grid=document.getElementById(toggle.getAttribute('aria-controls'));if(!grid)return;const expanded=toggle.getAttribute('aria-expanded')==='true';grid.querySelectorAll('[data-review-extra]').forEach(card=>card.hidden=expanded);toggle.setAttribute('aria-expanded',String(!expanded));const label=toggle.querySelector('[data-review-toggle-label]');if(label)label.textContent=expanded?'See more':'Show less';});
 function closeMenu(){const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.mobile-menu');if(toggle&&menu){toggle.setAttribute('aria-expanded','false');menu.hidden=true;}}
 function syncSticky(){const sticky=document.querySelector('[data-sticky-purchase]'),hero=document.querySelector('.hero'),offer=document.getElementById('offer');if(!sticky||!hero||!offer)return;sticky.hidden=!(window.innerWidth<=760&&hero.getBoundingClientRect().bottom<0&&offer.getBoundingClientRect().top>window.innerHeight*.65);document.body.classList.toggle('sticky-visible',!sticky.hidden);}
 document.addEventListener('click',event=>{const toggle=event.target.closest('.menu-toggle');if(toggle){const menu=document.getElementById(toggle.getAttribute('aria-controls'));if(!menu)return;const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));menu.hidden=open;}else if(event.target.closest('.mobile-menu a')||!event.target.closest('.site-header'))closeMenu();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
 document.addEventListener('submit',async event=>{const form=event.target.closest('.bojax-buy-form');if(!form)return;event.preventDefault();const button=form.querySelector('button[type="submit"]'),error=form.querySelector('.form-error');button.disabled=true;button.setAttribute('aria-busy','true');error.hidden=true;try{const response=await fetch(root()+'cart/add.js',{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});const result=await response.json();if(!response.ok)throw new Error(result.description||'Unable to add course to cart.');window.location.assign(root()+'checkout');}catch(e){error.textContent=e.message||'Could not continue. Please try again.';error.hidden=false;button.disabled=false;button.removeAttribute('aria-busy');}});
 document.addEventListener('change', event=>{if(!event.target.matches('[data-product-variant]'))return;const select=event.target,option=select.selectedOptions[0],container=select.closest('.product-info');if(!container||!option)return;container.querySelector('[data-variant-price]').textContent=option.dataset.price;const compare=container.querySelector('[data-variant-compare]');compare.textContent=option.dataset.compare;compare.hidden=!option.dataset.compare;const button=container.querySelector('[data-product-submit]');button.disabled=option.dataset.available!=='true';button.textContent=button.disabled?'Sold out':'Add to cart';});


 const clipStates=new WeakMap(), bundledSources=new Map();
 const prefersReducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
 function syncClip(card){const video=card.querySelector('video'),button=card.querySelector('[data-clip-toggle]');if(!video||!button)return;const paused=video.paused;button.querySelector('[data-playing]').hidden=paused;button.querySelector('[data-paused]').hidden=!paused;button.setAttribute('aria-label',(paused?'Play':'Pause')+' video '+button.dataset.index);}
 function decodeSource(url,key){
   if(bundledSources.has(url))return bundledSources.get(url);
   const pending=new Promise((resolve,reject)=>{
     function decode(){try{const payload=window.BojaxClipPayloads?.[key];if(!payload)throw new Error('Video data unavailable');const raw=atob(payload),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);resolve(URL.createObjectURL(new Blob([bytes],{type:'video/mp4'})));}catch(e){reject(e);}}
     if(window.BojaxClipPayloads?.[key]){decode();return;}
     const script=document.createElement('script');script.src=url;script.async=true;script.onload=decode;script.onerror=()=>reject(new Error('Unable to load clip'));document.head.appendChild(script);
   });
   bundledSources.set(url,pending);pending.catch(()=>bundledSources.delete(url));return pending;
 }
 async function ensureClip(card){
   const state=clipStates.get(card),video=card.querySelector('video');
   if(!state||!video)return false;
   if(state.ready)return true;
   if(state.pending)return state.pending;
   state.pending=(async()=>{try{video.src=await decodeSource(video.dataset.clipScript,video.dataset.clipKey);video.load();state.ready=true;return true;}catch(e){state.ready=false;syncClip(card);return false;}finally{state.pending=null;}})();
   return state.pending;
 }
 async function requestClipPlay(card){const state=clipStates.get(card),video=card.querySelector('video');if(!state||!video||state.manualPause)return;if(prefersReducedMotion.matches&&!state.userStarted)return;const ready=await ensureClip(card);if(!ready||state.manualPause||!state.visible)return;video.muted=true;video.play().catch(()=>syncClip(card));}
 const clipObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{entries.forEach(entry=>{const card=entry.target,video=card.querySelector('video'),state=clipStates.get(card);if(!video||!state)return;state.visible=entry.isIntersecting;if(state.visible){ensureClip(card);requestClipPlay(card);}else video.pause();});},{threshold:.10}):null;
 function initializeClips(scope=document){scope.querySelectorAll('[data-clip]').forEach(card=>{if(clipStates.has(card))return;const video=card.querySelector('video'),button=card.querySelector('[data-clip-toggle]');if(!video||!button)return;clipStates.set(card,{manualPause:false,userStarted:false,visible:!clipObserver,ready:!video.dataset.clipScript,pending:null});video.controls=false;video.muted=true;video.playsInline=true;video.disablePictureInPicture=true;video.disableRemotePlayback=true;if(prefersReducedMotion.matches){video.autoplay=false;video.pause();}['play','pause','loadeddata','error'].forEach(event=>video.addEventListener(event,()=>syncClip(card)));button.addEventListener('click',()=>{const state=clipStates.get(card);if(video.paused){state.manualPause=false;state.userStarted=true;state.visible=true;requestClipPlay(card);}else{state.manualPause=true;video.pause();}syncClip(card);});syncClip(card);if(clipObserver)clipObserver.observe(card);else requestClipPlay(card);});}
 initializeClips();
 document.addEventListener('shopify:section:load',event=>initializeClips(event.target));
 updateCycle();setInterval(updateCycle,1000);syncSticky();
 window.addEventListener('scroll',syncSticky,{passive:true});window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();syncSticky();},{passive:true});
 document.addEventListener('shopify:section:load',()=>{updateCycle();syncSticky();});
})();
