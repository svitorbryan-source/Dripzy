(() => {
  const legacyProducts = [
    {id:'nike-tee',brand:'Nike',category:'Camiseta',name:'Camiseta Essential',price:159.90,art:'tee',tone:'#d8d8da',url:'https://www.nike.com.br/',description:'Uma peça essencial de perfil esportivo, com caimento confortável e visual limpo.'},
    {id:'adidas-jacket',brand:'Adidas',category:'Jaqueta',name:'Jaqueta Track',price:379.90,art:'jacket',tone:'#bfc0c3',url:'https://www.adidas.com.br/',description:'Camada leve para completar o look, com linhas esportivas e acabamento minimalista.'},
    {id:'puma-cap',brand:'Puma',category:'Boné',name:'Boné Performance',price:149.90,art:'cap',tone:'#e4e4e6',url:'https://br.puma.com/',description:'Boné de perfil clássico para fechar a composição do look.'},
    {id:'vans-pants',brand:'Vans',category:'Calça',name:'Calça Cargo Street',price:329.90,art:'pants',tone:'#aeb0b4',url:'https://www.vans.com.br/',description:'Modelagem urbana com linhas práticas e uma silhueta versátil.'},
    {id:'nb-sneaker',brand:'New Balance',category:'Tênis',name:'Tênis 574',price:699.90,art:'shoe',tone:'#eeeeef',url:'https://www.newbalance.com.br/',description:'Silhueta casual com visual esportivo para acompanhar o look completo.'},
    {id:'nike-jacket',brand:'Nike',category:'Jaqueta',name:'Jaqueta Windrunner',price:449.90,art:'jacket',tone:'#96979a',url:'https://www.nike.com.br/',description:'Uma camada esportiva leve com recortes discretos e construção funcional.'},
    {id:'adidas-tee',brand:'Adidas',category:'Camiseta',name:'Camiseta Essentials',price:139.90,art:'tee',tone:'#c8c9cb',url:'https://www.adidas.com.br/',description:'Camiseta de uso diário com silhueta reta e acabamento minimalista.'},
    {id:'vans-cap',brand:'Vans',category:'Boné',name:'Boné Classic',price:129.90,art:'cap',tone:'#b7b8bb',url:'https://www.vans.com.br/',description:'Um clássico urbano para compor combinações casuais.'}
  ];
  const suppliedProducts = Array.isArray(window.DRIPZY_PRODUCTS) ? window.DRIPZY_PRODUCTS : [];
  const savedLegacyIds = (() => {
    try {
      const saved = [...JSON.parse(localStorage.getItem('dripzy_store_favorites') || '[]'), ...JSON.parse(localStorage.getItem('dripzy_store_look') || '[]')];
      return new Set(saved);
    } catch { return new Set(); }
  })();
  const products = suppliedProducts.length
    ? [...suppliedProducts.map(product => ({...product, price:Number(product.price)})), ...legacyProducts.filter(product => savedLegacyIds.has(product.id) && !suppliedProducts.some(item => item.id === product.id))]
    : legacyProducts;
  const brands = ['Nike', 'Adidas', 'Puma', 'Vans', 'New Balance', 'Todos'];
  const order = {Boné:0,Jaqueta:1,Camiseta:2,Calça:3,Tênis:4};
  const byId = new Map(products.map(product => [product.id, product]));
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const readList = (key) => { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };
  const price = value => Number(value || 0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const productPrice = product => price(product.price) + (product.priceNote ? ` ${escapeHtml(product.priceNote)}` : '');
  let favorites = new Set(readList('dripzy_store_favorites').filter(id => byId.has(id)));
  let look = readList('dripzy_store_look').filter(id => byId.has(id)).sort((a,b) => (order[byId.get(a).category] ?? 9) - (order[byId.get(b).category] ?? 9));
  let activeBrand = 'Todos';
  let searchText = '';
  let favoritesOnly = false;
  let selectedId = products[0]?.id || 'nike-tee';
  let modalId = null;
  let modalMode = 'full';
  let flipped = false;
  let zoomed = false;
  let cartOpen = false;
  let suppressRackClickUntil = 0;

  const icon = {
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></svg>',
    heart:(filled=false)=>'<svg viewBox="0 0 24 24" '+(filled?'fill="currentColor"':'fill="none"')+' stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.4 8.4c0 4.6-8.4 10-8.4 10S3.6 13 3.6 8.4a4.2 4.2 0 0 1 8.4-.3 4.2 4.2 0 0 1 8.4.3Z"/></svg>',
    bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16l-1 13H5L4 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>',
    rotate:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 8V4l-2.2 2.2A8 8 0 0 0 5 8M4 16v4l2.2-2.2A8 8 0 0 0 19 16"/><path d="M4 8h4M16 16h4"/></svg>',
    zoom:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.2 4.2M10.5 7.5v6M7.5 10.5h6"/></svg>'
  };

  function art(product, side='front') {
    const fill = product.tone;
    const dark = '#77797d';
    let shape = '';
    if (product.art === 'tee') {
      shape = `<path d="M53 34 40 40 19 58l13 20 17-11v99h62V67l17 11 13-20-21-18-13-6c-5 10-13 15-27 15S58 44 53 34Z" fill="${fill}" stroke="#96979a" stroke-width="2.2" stroke-linejoin="round"/><path d="M59 37c2 11 9 17 21 17s19-6 21-17" fill="none" stroke="#84868a" stroke-width="2.2"/><path d="M54 69v93M106 69v93" stroke="#f3f3f4" stroke-opacity=".22" stroke-width="1.4"/>${side==='front'?'<path d="M91 76h11v15H91z" fill="#babbbf" stroke="#8d8f93" stroke-width="1.2"/>':'<path d="M49 68c18 10 44 10 62 0" fill="none" stroke="#85878b" stroke-width="1.5"/>'}`;
    } else if (product.art === 'jacket') {
      shape = `<path d="M54 30 40 39 20 58l14 20 15-10v99h62V68l15 10 14-20-20-19-14-9c-6 12-14 17-26 17S60 42 54 30Z" fill="${fill}" stroke="#888a8e" stroke-width="2.2" stroke-linejoin="round"/><path d="M80 47v119" stroke="${dark}" stroke-width="2.4"/><path d="M57 34c3 12 9 17 23 17s20-5 23-17" fill="none" stroke="#888a8e" stroke-width="2"/><path d="M51 68v100M109 68v100" stroke="#f1f1f2" stroke-opacity=".23" stroke-width="1.4"/>${side==='front'?'<path d="M91 84h13M91 90h13" stroke="#77797d" stroke-width="1.7"/>':'<path d="M51 91c16 7 42 7 58 0M51 110c16 7 42 7 58 0" fill="none" stroke="#85878b" stroke-width="1.2"/>'}`;
    } else if (product.art === 'pants') {
      shape = `<path d="M43 28h74l8 145-31 4-7-94-8 94-31-4 8-145Z" fill="${fill}" stroke="#888a8e" stroke-width="2.2" stroke-linejoin="round"/><path d="M43 45h74M80 47v37" stroke="#7e8084" stroke-width="2"/><path d="M49 32v13M111 32v13" stroke="#ededee" stroke-opacity=".45" stroke-width="1.5"/>${side==='front'?'<path d="M48 61h22M90 61h22" stroke="#77797d" stroke-width="1.4"/>':'<path d="M51 82h22v28H51zM87 82h22v28H87z" fill="#96989c" stroke="#787a7e" stroke-width="1.4"/>'}`;
    } else if (product.art === 'cap') {
      shape = `<path d="M32 107c2-40 22-66 51-66 27 0 45 22 47 57l-2 14-96 4Z" fill="${fill}" stroke="#898b8f" stroke-width="2.2" stroke-linejoin="round"/><path d="M31 108c21-13 59-16 91-8 13 3 19 9 17 17-2 9-17 14-39 12l-68-5c-9-1-13-8-10-16 1-2 4-4 9-5Z" fill="#aeb0b4" stroke="#85878b" stroke-width="2"/>${side==='front'?'<path d="M82 50v55M60 57l9 47M104 57l-9 47" stroke="#8b8d91" stroke-width="1.3"/>':'<path d="M59 62c12-10 35-13 48-5M70 76h27M61 117c16-4 42-6 62-2" fill="none" stroke="#7b7d81" stroke-width="1.6"/>'}`;
    } else {
      shape = `<path d="M25 112c13-3 24-12 32-30l11-25 27 9c8 15 18 25 36 34l16 12c7 5 8 16 3 22-4 5-11 7-20 7H35c-13 0-22-8-22-17 0-6 4-10 12-12Z" fill="${fill}" stroke="#909195" stroke-width="2.2" stroke-linejoin="round"/><path d="M15 135h127c8 0 12 5 10 10-2 6-10 9-18 9H34c-13 0-21-5-22-12-1-4 0-6 3-7Z" fill="#c4c5c8" stroke="#85878a" stroke-width="2"/>${side==='front'?'<path d="M74 72 99 81M69 80l26 10M64 89l24 9" stroke="#888a8e" stroke-width="2"/><path d="M102 83c7 11 15 17 26 23" fill="none" stroke="#ededee" stroke-width="3"/>':'<path d="M49 108c9-9 17-19 22-33M53 112c17 2 39 4 58 12" fill="none" stroke="#87898d" stroke-width="2"/>'}`;
    }
    return `<svg class="ds-product-svg" viewBox="0 0 160 190" fill="none" aria-hidden="true">${shape}</svg>`;
  }

  function productVisual(product, side='front', className='ds-product-svg') {
    const source = side === 'back' ? product.backImage : product.image;
    if (source) return `<img class="${className} ds-product-photo" src="${escapeHtml(source)}" alt="${escapeHtml(product.name)} — ${side === 'back' ? 'verso' : 'frente'}" loading="lazy">`;
    if (product.art) return art(product, side);
    return '<span class="ds-product-placeholder">FOTO INDISPONÍVEL</span>';
  }

  function hanger() {
    return '<div class="ds-hanger" aria-hidden="true"><svg viewBox="0 0 72 44" fill="none"><path d="M36 3c0-4 7-4 7 1 0 4-7 7-7 12M36 16 8 33h56L36 16Z"/></svg></div>';
  }
  function persist() {
    localStorage.setItem('dripzy_store_favorites', JSON.stringify([...favorites]));
    localStorage.setItem('dripzy_store_look', JSON.stringify(look));
  }
  function filteredProducts() {
    const term = searchText.trim().toLocaleLowerCase('pt-BR');
    return products.filter(product => (activeBrand === 'Todos' || product.brand === activeBrand) && (!favoritesOnly || favorites.has(product.id)) && (!term || `${product.brand} ${product.category} ${product.name}`.toLocaleLowerCase('pt-BR').includes(term)));
  }
  function orderedLook() {
    return look.map(id => byId.get(id)).filter(Boolean);
  }
  function modalMarkup() {
    if (!modalId) return '';
    const product = byId.get(modalId);
    if (!product) return '';
    const added = look.includes(product.id);
    return `<div class="ds-product-layer" data-action="close-modal"><section class="ds-product-modal ${modalMode==='sheet'?'is-sheet':'is-full'}" role="dialog" aria-modal="true" aria-label="Detalhes de ${escapeHtml(product.name)}" data-modal-surface><button class="ds-product-close" type="button" data-action="close-modal" aria-label="Fechar">×</button><div class="ds-modal-viewer" data-modal-viewer><div class="ds-flip-scene ${flipped?'is-flipped':''} ${zoomed?'is-zoomed':''}"><div class="ds-flip-card"><div class="ds-flip-face is-front">${productVisual(product,'front')}</div>${product.backImage?`<div class="ds-flip-face is-back">${productVisual(product,'back')}</div>`:''}</div></div></div><div class="ds-modal-info"><span class="ds-modal-brand">${escapeHtml(product.brand)} · ${escapeHtml(product.category)}</span><h2 class="ds-modal-title">${escapeHtml(product.name)}</h2><strong class="ds-modal-price">${productPrice(product)}</strong><p class="ds-modal-description">${escapeHtml(product.description || 'Consulte os detalhes e as condições diretamente na loja oficial.')}</p><div class="ds-modal-controls"><button type="button" class="ds-modal-button" data-action="flip">${icon.rotate}<span>FRENTE / VERSO</span></button><button type="button" class="ds-modal-button" data-action="zoom">${icon.zoom}<span>${zoomed?'REDUZIR':'ZOOM'}</span></button><button type="button" class="ds-modal-button is-primary" data-action="add-look" data-id="${product.id}">${added?'ADICIONADO':'＋ LOOK'}</button></div><p class="ds-modal-hint" aria-live="polite">${product.backImage?'Arraste a peça para o lado para virar. O botão alterna entre frente e verso.':'Foto de verso indisponível para este produto.'}</p></div></section></div>`;
  }
  function cartMarkup() {
    if (!cartOpen) return '';
    const items = orderedLook();
    const total = items.reduce((sum,item)=>sum+item.price,0);
    return `<div class="ds-cart-layer"><button class="ds-cart-backdrop" type="button" data-action="close-cart" aria-label="Fechar carrinho"></button><aside class="ds-cart-drawer" aria-label="Carrinho e seu look"><header class="ds-cart-head"><h2>SEU LOOK</h2><button class="ds-product-close" type="button" data-action="close-cart" aria-label="Fechar">×</button></header>${items.length?`<div class="ds-cart-list">${items.map(item=>`<div class="ds-cart-item"><div class="ds-cart-art">${productVisual(item,'front')}</div><div class="ds-cart-item-copy"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.brand)} · ${productPrice(item)}</small></div><button class="ds-look-remove" type="button" data-action="remove-look" data-id="${item.id}" aria-label="Remover ${escapeHtml(item.name)}">×</button></div>`).join('')}</div>`:'<p class="ds-cart-empty">Seu look ainda está vazio. Toque em uma peça e adicione com + LOOK.</p>'}<div class="ds-cart-total"><span>VALOR DE REFERÊNCIA</span><strong>${price(total)}</strong></div><p class="ds-modal-hint">Preços e disponibilidade podem mudar na loja oficial.</p><button class="ds-cart-edit" type="button" data-action="close-cart" data-scroll-look>EDITAR SEU LOOK</button></aside></div>`;
  }
  function insertInLook(id) {
    if (look.includes(id)) return;
    const newRank = order[byId.get(id)?.category] ?? 9;
    const insertAt = look.findIndex(existing => (order[byId.get(existing)?.category] ?? 9) > newRank);
    if (insertAt < 0) look.push(id); else look.splice(insertAt,0,id);
    persist();
  }
  function moveLookItem(fromId,toId) {
    if (!fromId || !toId || fromId === toId) return;
    const from = look.indexOf(fromId), to = look.indexOf(toId);
    if (from < 0 || to < 0) return;
    look.splice(from,1); look.splice(to,0,fromId); persist(); render();
  }
  function render() {
    const visible = filteredProducts();
    if (visible.length && !visible.some(item => item.id === selectedId)) selectedId = visible[0].id;
    const selected = byId.get(selectedId) || products[0];
    const currentLook = orderedLook();
    const total = currentLook.reduce((sum,item)=>sum+item.price,0);
    const rack = visible.length ? visible.map((product,index)=>`<article class="ds-rack-item ${product.id===selectedId?'is-selected':''}" data-rack-item="${product.id}" style="--ds-index:${index}"><button class="ds-rack-select" type="button" data-action="open-full" data-id="${product.id}" aria-label="Abrir ${escapeHtml(product.name)}, ${escapeHtml(product.brand)}"><span class="ds-hang-group">${hanger()}<span class="ds-rack-art">${productVisual(product,'front')}</span></span></button><button class="ds-rack-fav ${favorites.has(product.id)?'is-fav':''}" type="button" data-action="toggle-favorite" data-id="${product.id}" aria-label="${favorites.has(product.id)?'Remover dos':'Adicionar aos'} favoritos" aria-pressed="${favorites.has(product.id)}">${icon.heart(favorites.has(product.id))}</button><div class="ds-rack-caption"><span class="ds-rack-brand">${escapeHtml(product.brand)}</span><span class="ds-rack-name">${escapeHtml(product.name)}</span><span class="ds-rack-price">${productPrice(product)}</span></div></article>`).join('') : '<div class="ds-rack-empty">Nenhuma peça encontrada. Ajuste a busca ou os filtros.</div>';
    const lookMarkup = currentLook.length ? `<div class="ds-look-list">${currentLook.map(item=>`<article class="ds-look-item" data-look-item="${item.id}" draggable="true" aria-label="Arraste para reorganizar ${escapeHtml(item.name)}"><div class="ds-look-mini">${productVisual(item,'front')}</div><div class="ds-look-copy"><span>${escapeHtml(item.category)}</span><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.brand)}</small></div><button class="ds-look-remove" type="button" data-action="remove-look" data-id="${item.id}" aria-label="Remover ${escapeHtml(item.name)}">×</button></article>`).join('')}</div>` : `<div class="ds-look-empty"><div class="ds-look-slot"><span class="ds-look-slot-mark">⌃</span><small>Boné</small></div><div class="ds-look-slot"><span class="ds-look-slot-mark">╱</span><small>Jaqueta / camiseta</small></div><div class="ds-look-slot"><span class="ds-look-slot-mark">⋮</span><small>Calça</small></div><div class="ds-look-slot"><span class="ds-look-slot-mark">↗</span><small>Tênis</small></div></div>`;
    const brandMarkup = brands.map(brand=>`<button class="ds-brand-btn ${activeBrand===brand?'is-active':''}" type="button" data-action="brand-filter" data-brand="${brand}" aria-pressed="${activeBrand===brand}">${brand.toUpperCase()}</button>`).join('');
    shell.innerHTML = `<section class="dripzy-storefront" aria-label="Loja Dripzy"><div class="ds-layout"><header class="ds-topbar"><button class="ds-wordmark" type="button" aria-label="Dripzy">DRIPZY</button><label class="ds-search">${icon.search}<input id="ds-store-search" type="search" aria-label="Buscar produtos" placeholder="BUSCAR PEÇAS" autocomplete="off" value="${escapeHtml(searchText)}"></label><div class="ds-tools"><button class="ds-icon-button ${favoritesOnly?'is-active':''}" type="button" data-action="toggle-favorites" aria-label="Filtrar favoritos" aria-pressed="${favoritesOnly}">${icon.heart(favoritesOnly)}</button><button class="ds-icon-button" type="button" data-action="open-cart" aria-label="Abrir seu look">${icon.bag}<span class="ds-count">${currentLook.length}</span></button></div></header><nav class="ds-brand-filter" aria-label="Filtrar por marca">${brandMarkup}</nav><main><div class="ds-stage-heading"><h1>ESCOLHA SUA PEÇA</h1><p>Arraste para o lado · puxe para baixo · toque para ampliar</p></div><section class="ds-rack-wrap" aria-label="Roupas no varal"><div class="ds-rope" aria-hidden="true"></div><div class="ds-rack-track" id="ds-rack-track">${rack}</div></section><p class="ds-rack-hint">PEÇAS SELECIONADAS PARA VOCÊ</p><section class="ds-look" id="ds-look"><div class="ds-look-head"><h2>SEU LOOK</h2><span class="ds-look-count">${currentLook.length} ${currentLook.length===1?'PEÇA':'PEÇAS'} · ARRASTE PARA REORGANIZAR</span></div><div class="ds-look-content"><div id="ds-look-items">${lookMarkup}</div><div class="ds-look-count">${currentLook.length?`TOTAL DE REFERÊNCIA&nbsp; ${price(total)}`:'ADICIONE PEÇAS COM + LOOK'}</div></div><p class="ds-look-reorder-hint">Preços e disponibilidade podem mudar na loja oficial.</p></section></main></div><footer class="ds-buybar"><div class="ds-buy-copy"><span class="ds-buy-brand">${escapeHtml(selected.brand)}</span><strong class="ds-buy-name">${escapeHtml(selected.name)}</strong></div><strong class="ds-buy-price">${productPrice(selected)}</strong><a class="ds-buy-link" href="${selected.url}" target="_blank" rel="noopener noreferrer">COMPRAR NA LOJA OFICIAL</a></footer>${modalMarkup()}${cartMarkup()}</section>`;
    bindRackGestures();
    bindLookDrag();
    bindModalSwipe();
  }
  function openProduct(id,mode) {
    if (!byId.has(id)) return;
    selectedId = id; modalId = id; modalMode = mode || 'full'; flipped = false; zoomed = false; cartOpen = false; render();
  }
  function bindRackGestures() {
    const track=document.getElementById('ds-rack-track');
    document.querySelectorAll('.dripzy-storefront .ds-rack-select').forEach(button=>{
      let startX=0,startY=0,lastX=0,movedX=false;
      button.addEventListener('pointerdown',event=>{startX=lastX=event.clientX;startY=event.clientY;movedX=false;try{button.setPointerCapture(event.pointerId);}catch{}},{passive:true});
      button.addEventListener('pointermove',event=>{const dx=event.clientX-lastX,totalX=event.clientX-startX,totalY=event.clientY-startY;if(Math.abs(totalX)>8&&Math.abs(totalX)>Math.abs(totalY)*.9){if(track)track.scrollLeft-=dx;movedX=true}lastX=event.clientX;},{passive:true});
      button.addEventListener('pointerup',event=>{
        const dx=event.clientX-startX,dy=event.clientY-startY;
        if (dy>55 && Math.abs(dy)>Math.abs(dx)*1.15) {
          suppressRackClickUntil=Date.now()+550;
          openProduct(button.dataset.id,'sheet');
        } else if (movedX||Math.abs(dx)>36) suppressRackClickUntil=Date.now()+450;
      });
      button.addEventListener('pointercancel',()=>{if(movedX)suppressRackClickUntil=Date.now()+450;});
    });
  }
  function bindModalSwipe() {
    const viewer=document.querySelector('.dripzy-storefront .ds-modal-viewer');
    if(!viewer)return;
    let startX=0;
    viewer.addEventListener('pointerdown',event=>{startX=event.clientX;},{passive:true});
    viewer.addEventListener('pointerup',event=>{if(Math.abs(event.clientX-startX)>48){const product=byId.get(modalId);if(!product?.backImage){const hint=document.querySelector('.ds-modal-hint');if(hint)hint.textContent='Foto de verso indisponível para este produto.';return;}flipped=!flipped;document.querySelector('.ds-flip-scene')?.classList.toggle('is-flipped',flipped);}});
  }
  function bindLookDrag() {
    let draggedId='';
    document.querySelectorAll('.dripzy-storefront .ds-look-item').forEach(item=>{
      const id=item.dataset.lookItem;
      item.addEventListener('dragstart',event=>{draggedId=id;item.classList.add('is-dragging');event.dataTransfer?.setData('text/plain',id);});
      item.addEventListener('dragend',()=>item.classList.remove('is-dragging'));
      item.addEventListener('dragover',event=>event.preventDefault());
      item.addEventListener('drop',event=>{event.preventDefault();moveLookItem(draggedId||event.dataTransfer?.getData('text/plain'),id);});
      let startX=0,startY=0;
      item.addEventListener('pointerdown',event=>{if(event.target.closest('button'))return;startX=event.clientX;startY=event.clientY;try{item.setPointerCapture(event.pointerId);}catch{}},{passive:true});
      item.addEventListener('pointerup',event=>{
        if(event.target.closest('button'))return;
        const dx=event.clientX-startX,dy=event.clientY-startY;
        if(Math.abs(dx)+Math.abs(dy)<22)return;
        const target=document.elementFromPoint(event.clientX,event.clientY)?.closest('.ds-look-item');
        if(target)moveLookItem(id,target.dataset.lookItem);
      });
    });
  }
  function handleClick(event) {
    const actionElement=event.target.closest('[data-action]');
    if(!actionElement)return;
    const action=actionElement.dataset.action;
    const id=actionElement.dataset.id;
    if(action==='brand-filter'){activeBrand=actionElement.dataset.brand||'Todos';favoritesOnly=false;render();return;}
    if(action==='toggle-favorites'){favoritesOnly=!favoritesOnly;render();return;}
    if(action==='toggle-favorite'){if(favorites.has(id))favorites.delete(id);else favorites.add(id);persist();render();return;}
    if(action==='open-full'){if(Date.now()<suppressRackClickUntil)return;openProduct(id,'full');return;}
    if(action==='close-modal'){if(event.target.closest('[data-modal-surface]')&&!event.target.closest('.ds-product-close'))return;modalId=null;flipped=false;zoomed=false;render();return;}
    if(action==='flip'){const product=byId.get(modalId);if(!product?.backImage){const hint=document.querySelector('.ds-modal-hint');if(hint)hint.textContent='Foto de verso indisponível para este produto.';return;}flipped=!flipped;document.querySelector('.ds-flip-scene')?.classList.toggle('is-flipped',flipped);return;}
    if(action==='zoom'){zoomed=!zoomed;document.querySelector('.ds-flip-scene')?.classList.toggle('is-zoomed',zoomed);const button=actionElement.querySelector('span');if(button)button.textContent=zoomed?'REDUZIR':'ZOOM';return;}
    if(action==='add-look'){insertInLook(id);render();return;}
    if(action==='remove-look'){look=look.filter(itemId=>itemId!==id);persist();render();return;}
    if(action==='open-cart'){cartOpen=true;modalId=null;render();return;}
    if(action==='close-cart'){cartOpen=false;render();if(actionElement.hasAttribute('data-scroll-look'))document.getElementById('ds-look')?.scrollIntoView({behavior:'smooth',block:'center'});return;}
  }
  function handleInput(event) {
    if(event.target.id!=='ds-store-search')return;
    const cursor=event.target.selectionStart;
    searchText=event.target.value;
    render();
    const input=document.getElementById('ds-store-search');
    input?.focus();
    if(cursor!==null&&input?.setSelectionRange)input.setSelectionRange(cursor,cursor);
  }
  const shell=document.getElementById('shell');
  if(!shell)return;
  shell.onclick=handleClick;
  shell.oninput=handleInput;
  window.renderDripzyHome=render;
})();
