/* ========== NAV & FOOTER RENDER ========== */
function renderNav(){
  const current = location.pathname.split('/').pop() || 'index.html';
  const links = [
    {href:'index.html',label:'Home'},
    {href:'shop.html',label:'Shop'},
    {href:'custom.html',label:'Custom Art'},
    {href:'about.html',label:'Story'},
    {href:'faq.html',label:'FAQ'},
    {href:'contact.html',label:'Contact'}
  ];
  const navHTML = links.map(l=>`<a href="${l.href}" class="${current===l.href?'active':''}">${l.label}</a>`).join('');
  const header = document.getElementById('siteHeader');
  if(header) header.innerHTML = `
    <div class="header-inner">
      <a href="index.html" class="logo">Stitch<span>&</span>Soul</a>
      <nav class="main-nav" id="mainNav">${navHTML}</nav>
      <div style="display:flex;gap:.5rem;align-items:center">
        <button class="cart-toggle" id="cartToggle" aria-label="Cart">🧵 <span class="cart-count" id="cartCount">0</span></button>
        <button class="menu-toggle" id="menuToggle" aria-label="Menu">☰</button>
      </div>
    </div>`;
  document.getElementById('cartToggle').onclick = openCart;
  document.getElementById('menuToggle').onclick = ()=>document.getElementById('mainNav').classList.toggle('open');

  const footer = document.getElementById('siteFooter');
  if(footer) footer.innerHTML = `
    <div class="footer-links">
      <a href="shop.html">Shop</a><a href="custom.html">Custom</a>
      <a href="about.html">About</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a>
    </div>
    <p>© ${new Date().getFullYear()} Stitch & Soul. Handmade with care. 🌿</p>`;
}

/* ========== CART STATE ========== */
let cart = JSON.parse(localStorage.getItem('stitchCart')||'[]');
function saveCart(){localStorage.setItem('stitchCart',JSON.stringify(cart))}
function updateCartCount(){
  const c = document.getElementById('cartCount');
  if(c) c.textContent = cart.reduce((s,i)=>s+i.qty,0);
}

/* ========== PRODUCT CARD ========== */
function productCard(p){
  const div = document.createElement('div');
  div.className = 'product-card';
  div.innerHTML = `
    <a href="product.html?id=${p.id}" class="product-image">${p.art}</a>
    <div class="product-info">
      <p class="product-category">${p.category}</p>
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <p class="product-price">${CONFIG.currency}${p.price.toFixed(2)}</p>
      <div class="product-actions">
        <button class="btn-add" data-add="${p.id}">Add to Cart</button>
        <button class="btn-buy" data-buy="${p.id}">Buy Now</button>
      </div>
    </div>`;
  div.querySelector('[data-add]').onclick = ()=>addToCart(p.id);
  div.querySelector('[data-buy]').onclick = ()=>{ addToCart(p.id); openCheckout(); };
  return div;
}

/* ========== ADD / REMOVE CART ========== */
function addToCart(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  const ex = cart.find(x=>x.id===id);
  if(ex) ex.qty++; else cart.push({id, name:p.name, price:p.price, art:p.art, qty:1});
  saveCart(); updateCartCount(); renderCart(); toast(`${p.name} added`);
}
function removeFromCart(id){
  cart = cart.filter(x=>x.id!==id);
  saveCart(); updateCartCount(); renderCart();
}

/* ========== RENDER CART ========== */
function renderCart(){
  const c = document.getElementById('cartItems');
  if(!c) return;
  if(!cart.length){ c.innerHTML='<p class="cart-empty">Your cart is empty. Add a piece you love.</p>'; document.getElementById('cartTotal').textContent=CONFIG.currency+'0.00'; return; }
  c.innerHTML = cart.map(i=>`
    <div class="cart-item">
      <div class="cart-item-img">${i.art||'🧵'}</div>
      <div class="cart-item-details">
        <h4>${i.name}</h4><p>Qty: ${i.qty}</p>
        <button class="cart-item-remove" data-rm="${i.id}">Remove</button>
      </div>
      <div class="cart-item-price">${CONFIG.currency}${(i.price*i.qty).toFixed(2)}</div>
    </div>`).join('');
  c.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>removeFromCart(b.dataset.rm));
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  document.getElementById('cartTotal').textContent = CONFIG.currency+total.toFixed(2);
}

/* ========== CART DRAWER ========== */
function openCart(){document.getElementById('cartDrawer')?.classList.add('open');document.getElementById('cartOverlay')?.classList.add('active')}
function closeCart(){document.getElementById('cartDrawer')?.classList.remove('open');document.getElementById('cartOverlay')?.classList.remove('active')}

/* ========== CHECKOUT MODAL ========== */
function openCheckout(){
  if(!cart.length){toast('Cart is empty');return}
  closeCart();
  const m = document.getElementById('checkoutModal');
  if(m) m.classList.add('open');
  updateCheckoutTotal();
}
function updateCheckoutTotal(){
  const t = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const el = document.getElementById('checkoutTotal');
  if(el) el.textContent = CONFIG.currency+t.toFixed(2);
}
function buildOrderText(name,phone,addr,notes){
  const items = cart.map(i=>`• ${i.name} × ${i.qty} — ${CONFIG.currency}${(i.price*i.qty).toFixed(2)}`).join('\n');
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  return `🌸 NEW ORDER — Stitch & Soul\n\n${items}\n\nTotal: ${CONFIG.currency}${total.toFixed(2)}\n\nName: ${name}\nPhone: ${phone}\nAddress: ${addr}\nNotes: ${notes||'—'}`;
}
function placeOrder(via){
  const name = document.getElementById('ckName').value.trim();
  const phone = document.getElementById('ckPhone').value.trim();
  const addr = document.getElementById('ckAddr').value.trim();
  const notes = document.getElementById('ckNotes').value.trim();
  if(!name||!phone||!addr){toast('Please fill all required fields');return}
  const text = buildOrderText(name,phone,addr,notes);
  if(via==='whatsapp'){
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`,'_blank');
  } else {
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('New Order — Stitch & Soul')}&body=${encodeURIComponent(text)}`;
  }
  cart = []; saveCart(); updateCartCount(); renderCart();
  document.getElementById('checkoutModal').classList.remove('open');
  toast('Order sent! We will contact you shortly 🌸');
}

/* ========== TOAST ========== */
function toast(msg){
  let t = document.getElementById('toast');
  if(!t){ t=document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(window._toastT);
  window._toastT = setTimeout(()=>t.classList.remove('show'),2500);
}

/* ========== PAGE: HOME ========== */
function initHome(){
  const grid = document.getElementById('featuredGrid');
  if(!grid) return;
  PRODUCTS.filter(p=>p.featured).slice(0,3).forEach(p=>grid.appendChild(productCard(p)));
}

/* ========== PAGE: SHOP ========== */
let shopFilter='all', shopSearch='';
function initShop(){
  const grid = document.getElementById('shopGrid');
  if(!grid) return;
  const render = ()=>{
    grid.innerHTML='';
    const list = PRODUCTS.filter(p=>
      (shopFilter==='all'||p.category===shopFilter) &&
      p.name.toLowerCase().includes(shopSearch.toLowerCase())
    );
    if(!list.length){grid.innerHTML='<p style="text-align:center;grid-column:1/-1;color:#6b705c">No pieces match your search.</p>';return;}
    list.forEach(p=>grid.appendChild(productCard(p)));
  };
  render();
  document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));
    b.classList.add('active'); shopFilter=b.dataset.filter; render();
  });
  const s = document.getElementById('searchInput');
  if(s) s.oninput = e=>{shopSearch=e.target.value;render()};
}

/* ========== PAGE: PRODUCT DETAIL ========== */
function initProduct(){
  const wrap = document.getElementById('productDetail');
  if(!wrap) return;
  const id = new URLSearchParams(location.search).get('id');
  const p = PRODUCTS.find(x=>x.id===id) || PRODUCTS[0];
  wrap.innerHTML = `
    <div class="detail-art">${p.art}</div>
    <div class="detail-info">
      <p class="detail-cat">${p.category}</p>
      <h1>${p.name}</h1>
      <p class="detail-price">${CONFIG.currency}${p.price.toFixed(2)}</p>
      <p class="detail-desc">${p.desc}</p>
      <div class="detail-meta">
        <p><strong>Materials:</strong> Natural cotton/linen fabric, DMC cotton floss</p>
        <p><strong>Size:</strong> 8 × 8 inches (20 × 20 cm) framed hoop</p>
        <p><strong>Time to make:</strong> 12–18 hours, one-of-a-kind</p>
        <p><strong>Ships:</strong> Worldwide within 5–7 business days</p>
      </div>
      <div class="detail-actions">
        <button class="btn btn-primary" id="addBtn">Add to Cart</button>
        <button class="btn btn-gold" id="buyBtn">Buy Now</button>
      </div>
    </div>`;
  document.getElementById('addBtn').onclick = ()=>addToCart(p.id);
  document.getElementById('buyBtn').onclick = ()=>{addToCart(p.id);openCheckout()};
}

/* ========== PAGE: CUSTOM DESIGN CANVAS ========== */
function initCustom(){
  const canvas = document.getElementById('drawCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const SIZE = 600;
  canvas.width = SIZE; canvas.height = SIZE;
  let drawing = false, drawing_enabled = true;
  let currentColor = '#c17a5e';
  let currentSize = 3;
  let currentFabric = '#f5efe6';
  let bgImage = null;
  let undoStack = [];
  let redoStack = [];

  function fillFabric(){
    ctx.fillStyle = currentFabric;
    ctx.fillRect(0,0,SIZE,SIZE);
    // subtle fabric texture lines
    ctx.strokeStyle = 'rgba(0,0,0,0.025)';
    ctx.lineWidth = 1;
    for(let i=0;i<SIZE;i+=6){
      ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(SIZE,i);ctx.stroke();
      ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,SIZE);ctx.stroke();
    }
    if(bgImage){
      const scale = Math.min(SIZE/bgImage.width, SIZE/bgImage.height) * 0.85;
      const w = bgImage.width*scale, h = bgImage.height*scale;
      ctx.drawImage(bgImage,(SIZE-w)/2,(SIZE-h)/2,w,h);
    }
  }
  fillFabric();

  function saveState(){ undoStack.push(ctx.getImageData(0,0,SIZE,SIZE)); if(undoStack.length>20) undoStack.shift(); redoStack=[]; }

  function pos(e){
    const r = canvas.getBoundingClientRect();
    const x = (e.touches?e.touches[0].clientX:e.clientX)-r.left;
    const y = (e.touches?e.touches[0].clientY:e.clientY)-r.top;
    return {x:x*(SIZE/r.width), y:y*(SIZE/r.height)};
  }

  function start(e){ if(!drawing_enabled)return; e.preventDefault(); saveState(); drawing=true; const p=pos(e); ctx.beginPath(); ctx.moveTo(p.x,p.y); }
  function move(e){
    if(!drawing)return; e.preventDefault();
    const p = pos(e);
    ctx.strokeStyle = currentColor; ctx.lineWidth = currentSize; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.lineTo(p.x,p.y); ctx.stroke();
  }
  function end(){ drawing=false; }

  canvas.addEventListener('mousedown',start); canvas.addEventListener('mousemove',move);
  canvas.addEventListener('mouseup',end); canvas.addEventListener('mouseleave',end);
  canvas.addEventListener('touchstart',start,{passive:false});
  canvas.addEventListener('touchmove',move,{passive:false});
  canvas.addEventListener('touchend',end);

  // Color swatches
  document.querySelectorAll('[data-color]').forEach(s=>s.onclick=()=>{
    document.querySelectorAll('[data-color]').forEach(x=>x.classList.remove('active'));
    s.classList.add('active'); currentColor = s.dataset.color;
  });
  // Fabric swatches
  document.querySelectorAll('[data-fabric]').forEach(s=>s.onclick=()=>{
    document.querySelectorAll('[data-fabric]').forEach(x=>x.classList.remove('active'));
    s.classList.add('active'); currentFabric = s.dataset.fabric;
    // re-draw fabric but keep art? simplest: warn user and clear
    if(confirm('Changing fabric will clear your art. Continue?')){
      fillFabric(); undoStack=[]; redoStack=[];
    } else {
      s.classList.remove('active');
      document.querySelector(`[data-fabric="${currentFabric}"]`).classList.add('active');
    }
  });
  // Size slider
  const sizeSlider = document.getElementById('sizeSlider');
  if(sizeSlider) sizeSlider.oninput = e=>{currentSize=parseInt(e.target.value);document.getElementById('sizeVal').textContent=currentSize};

  // Upload
  const fileInput = document.getElementById('imageUpload');
  if(fileInput) fileInput.onchange = e=>{
    const f = e.target.files[0]; if(!f)return;
    const reader = new FileReader();
    reader.onload = ev=>{
      const img = new Image();
      img.onload = ()=>{ bgImage = img; fillFabric(); saveState(); toast('Image added'); };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(f);
  };

  // Undo/Redo/Clear/Save
  document.getElementById('undoBtn').onclick = ()=>{
    if(!undoStack.length)return;
    redoStack.push(ctx.getImageData(0,0,SIZE,SIZE));
    ctx.putImageData(undoStack.pop(),0,0);
  };
  document.getElementById('redoBtn').onclick = ()=>{
    if(!redoStack.length)return;
    undoStack.push(ctx.getImageData(0,0,SIZE,SIZE));
    ctx.putImageData(redoStack.pop(),0,0);
  };
  document.getElementById('clearBtn').onclick = ()=>{ if(confirm('Clear the canvas?')){saveState();fillFabric();} };
  document.getElementById('saveBtn').onclick = ()=>{
    const link = document.createElement('a');
    link.download = 'my-embroidery-design.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    toast('Design saved to your device');
  };

  // Add custom to cart
  document.getElementById('orderCustomBtn').onclick = ()=>{
    const dataUrl = canvas.toDataURL('image/png');
    addToCartCustom(dataUrl);
    openCheckout();
  };

  function addToCartCustom(dataUrl){
    const item = {
      id: 'custom-'+Date.now(),
      name: 'Custom Hand-Embroidered Design',
      price: 85,
      art: `<img src="${dataUrl}" style="width:100%;height:100%;object-fit:cover">`,
      qty: 1
    };
    cart.push(item);
    saveCart(); updateCartCount(); renderCart();
    toast('Custom design added to cart');
  }
}

/* ========== PAGE: FAQ ACCORDION ========== */
function initFaq(){
  document.querySelectorAll('.faq-q').forEach(q=>q.onclick=()=>q.parentElement.classList.toggle('open'));
}

/* ========== PAGE: CONTACT FORM ========== */
function initContact(){
  const f = document.getElementById('contactForm');
  if(!f) return;
  f.onsubmit = e=>{
    e.preventDefault();
    const name = f.name.value, email = f.email.value, msg = f.message.value;
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Message from '+name)}&body=${encodeURIComponent(msg+'\n\nReply to: '+email)}`;
    toast('Opening your email app...');
  };
}

/* ========== BOOT ========== */
document.addEventListener('DOMContentLoaded',()=>{
  renderNav();
  updateCartCount();
  renderCart();
  initHome(); initShop(); initProduct(); initCustom(); initFaq(); initContact();
  document.getElementById('cartClose')?.addEventListener('click',closeCart);
  document.getElementById('cartOverlay')?.addEventListener('click',closeCart);
  document.getElementById('checkoutOpenBtn')?.addEventListener('click',openCheckout);
  document.getElementById('checkoutClose')?.addEventListener('click',()=>document.getElementById('checkoutModal').classList.remove('open'));
  document.getElementById('orderWhatsapp')?.addEventListener('click',()=>placeOrder('whatsapp'));
  document.getElementById('orderEmail')?.addEventListener('click',()=>placeOrder('email'));
});