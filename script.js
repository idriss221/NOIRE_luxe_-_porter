// ===========================
// Configuration boutique
// ===========================
const WAVE_NUMBER = '+221 77 067 32 33';
const WHATSAPP_NUMBER = '221770673233'; // format international sans + ni espaces

// ===========================
// Données produits
// ===========================
const shoes = [
  { id:'sh1', name:'ZENITH Mangue', cat:'Sneaker basse', price:25000, old:null, badge:'BEST-SELLER', colors:['#FF6B35','#1B1530'], img:'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=800&auto=format&fit=crop' },
  { id:'sh2', name:'OASIS Turquoise', cat:'Sneaker haute', price:32000, old:39000, badge:'PROMO', colors:['#00B4A6','#1B1530'], img:'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?q=80&w=800&auto=format&fit=crop' },
  { id:'sh3', name:'SAFRAN Runner', cat:'Running', price:28000, old:null, badge:'NOUVEAU', colors:['#FFC857','#1B1530'], img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop' },
  { id:'sh4', name:'DUNE Slip-on', cat:'Sneaker basse', price:21000, old:null, badge:null, colors:['#1B1530','#FFC857'], img:'https://images.unsplash.com/photo-1465479423260-c4afc24172c6?q=80&w=800&auto=format&fit=crop' },
  { id:'sh5', name:'FUCHSIA High', cat:'Sneaker haute', price:34000, old:null, badge:'NOUVEAU', colors:['#E91E63','#1B1530'], img:'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop' },
  { id:'sh6', name:'SAVANE Trail', cat:'Outdoor', price:30000, old:36000, badge:'PROMO', colors:['#FF6B35','#00B4A6'], img:'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800&auto=format&fit=crop' },
  { id:'sh7', name:'COTON Canvas', cat:'Sneaker basse', price:18000, old:null, badge:null, colors:['#FFF8EC','#1B1530'], img:'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800&auto=format&fit=crop' },
  { id:'sh8', name:'MÉTRO Chelsea', cat:'Boot', price:37000, old:null, badge:null, colors:['#1B1530'], img:'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=800&auto=format&fit=crop' }
];

const clothes = [
  { id:'cl1', name:'Hoodie Oversize Mangue', cat:'Sweat', price:16000, old:null, badge:'BEST-SELLER', colors:['#FF6B35','#1B1530'], img:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop' },
  { id:'cl2', name:'Veste Cargo Safran', cat:'Veste', price:24000, old:29000, badge:'PROMO', colors:['#FFC857','#00B4A6'], img:'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop' },
  { id:'cl3', name:'Tee Soleya Turquoise', cat:'T-shirt', price:8000, old:null, badge:null, colors:['#00B4A6','#1B1530'], img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop' },
  { id:'cl4', name:'Pantalon Cargo Nuit', cat:'Pantalon', price:19000, old:null, badge:'NOUVEAU', colors:['#1B1530','#00B4A6'], img:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop' },
  { id:'cl5', name:'Blouson Technique Fuchsia', cat:'Veste', price:33000, old:null, badge:'NOUVEAU', colors:['#E91E63','#1B1530'], img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop' },
  { id:'cl6', name:'Sweat Col Zip Turquoise', cat:'Sweat', price:17000, old:null, badge:null, colors:['#00B4A6','#1B1530'], img:'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop' },
  { id:'cl7', name:'Short Toile Safran', cat:'Short', price:11000, old:13500, badge:'PROMO', colors:['#FFC857'], img:'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop' },
  { id:'cl8', name:'Casquette Mangue', cat:'Accessoire', price:7000, old:null, badge:null, colors:['#1B1530','#FF6B35'], img:'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop' }
];

const allProducts = [...shoes, ...clothes];
const newArrivals = allProducts.filter(p => p.badge === 'NOUVEAU').concat(
  allProducts.filter(p => p.badge !== 'NOUVEAU').slice(0,4)
).slice(0,4);

// ===========================
// Utilitaires
// ===========================
function formatFCFA(n){
  return n.toLocaleString('fr-FR').replace(/,/g,' ') + ' FCFA';
}

function badgeClass(badge){
  if(badge === 'NOUVEAU') return 'new';
  if(badge === 'PROMO') return 'promo';
  return '';
}

// ===========================
// Rendu des cartes produit
// ===========================
function priceHTML(p){
  if(p.old){
    return `<span class="product-price"><span class="old">${formatFCFA(p.old)}</span>${formatFCFA(p.price)}</span>`;
  }
  return `<span class="product-price">${formatFCFA(p.price)}</span>`;
}

function cardHTML(p){
  return `
  <article class="product-card" data-id="${p.id}">
    <div class="product-img-wrap">
      ${p.badge ? `<span class="product-badge ${badgeClass(p.badge)}">${p.badge}</span>` : ''}
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <button class="add-cart-btn" aria-label="Ajouter au panier" data-add="${p.id}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
      </button>
    </div>
    <div class="product-info">
      <span class="product-cat">${p.cat}</span>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-price-row">
        ${priceHTML(p)}
        <div class="product-colors">
          ${p.colors.map(c => `<span class="swatch" style="background:${c}"></span>`).join('')}
        </div>
      </div>
    </div>
  </article>`;
}

function renderGrid(containerId, items){
  document.getElementById(containerId).innerHTML = items.map(cardHTML).join('');
}

renderGrid('newArrivals', newArrivals);
renderGrid('shoesGrid', shoes);
renderGrid('clothesGrid', clothes);

// ===========================
// État du panier
// ===========================
let cart = []; // [{id, qty}]

function getCartDetails(){
  return cart.map(item => {
    const product = allProducts.find(p => p.id === item.id);
    return { ...product, qty: item.qty, lineTotal: product.price * item.qty };
  });
}

function getCartTotal(){
  return getCartDetails().reduce((sum, item) => sum + item.lineTotal, 0);
}

function getCartCount(){
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(id){
  const existing = cart.find(item => item.id === id);
  if(existing){
    existing.qty++;
  } else {
    cart.push({ id, qty:1 });
  }
  renderCart();
  const product = allProducts.find(p => p.id === id);
  showToast(`${product.name} ajouté au panier`);
  pulseCartIcon();
}

function changeQty(id, delta){
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){
    cart = cart.filter(i => i.id !== id);
  }
  renderCart();
}

function removeFromCart(id){
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

function pulseCartIcon(){
  const el = document.getElementById('cartCount');
  el.style.transform = 'scale(1.5)';
  setTimeout(()=> el.style.transform = 'scale(1)', 200);
}

// ===========================
// Rendu du panier (drawer)
// ===========================
function renderCart(){
  const items = getCartDetails();
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartFooterEl = document.getElementById('cartFooter');
  const cartCountEl = document.getElementById('cartCount');

  cartCountEl.textContent = getCartCount();

  if(items.length === 0){
    cartItemsEl.style.display = 'none';
    cartEmptyEl.style.display = 'flex';
    cartFooterEl.style.display = 'none';
    return;
  }

  cartItemsEl.style.display = 'flex';
  cartEmptyEl.style.display = 'none';
  cartFooterEl.style.display = 'block';

  cartItemsEl.innerHTML = items.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatFCFA(item.lineTotal)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-qty-down="${item.id}">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-qty-up="${item.id}">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-remove="${item.id}">Retirer</button>
    </div>
  `).join('');

  document.getElementById('cartTotal').textContent = formatFCFA(getCartTotal());
}

// ===========================
// Délégation d'événements globale
// ===========================
document.body.addEventListener('click', (e)=>{
  const addBtn = e.target.closest('[data-add]');
  if(addBtn){ addToCart(addBtn.dataset.add); return; }

  const qtyUp = e.target.closest('[data-qty-up]');
  if(qtyUp){ changeQty(qtyUp.dataset.qtyUp, 1); return; }

  const qtyDown = e.target.closest('[data-qty-down]');
  if(qtyDown){ changeQty(qtyDown.dataset.qtyDown, -1); return; }

  const removeBtn = e.target.closest('[data-remove]');
  if(removeBtn){ removeFromCart(removeBtn.dataset.remove); return; }
});

// ===========================
// Toast
// ===========================
const toastEl = document.getElementById('toast');
let toastTimer = null;
function showToast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toastEl.classList.remove('show'), 2400);
}

// ===========================
// Drawer panier — ouverture/fermeture
// ===========================
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');

function openCart(){
  cartDrawer.classList.add('open');
  overlay.classList.add('show');
}
function closeCartDrawer(){
  cartDrawer.classList.remove('open');
  overlay.classList.remove('show');
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCartDrawer);
overlay.addEventListener('click', ()=>{
  closeCartDrawer();
  closeCheckout();
});
document.getElementById('emptyShopBtn').addEventListener('click', closeCartDrawer);

// ===========================
// TUNNEL DE COMMANDE
// ===========================
const checkoutOverlay = document.getElementById('checkoutOverlay');
const dpFill = document.getElementById('dpFill');
const dpStations = document.querySelectorAll('.dp-station');
let currentStep = 1;
let orderAddress = {};
let orderId = '';

function setStep(step){
  currentStep = step;
  document.querySelectorAll('.checkout-step').forEach(el => el.hidden = true);
  document.getElementById('step' + step).hidden = false;

  const progressPercent = { 1: 5, 2: 38, 3: 70, 4: 100 }[step];
  dpFill.style.width = progressPercent + '%';

  dpStations.forEach(station => {
    const s = parseInt(station.dataset.step, 10);
    station.classList.remove('active','done');
    if(s < step) station.classList.add('done');
    if(s === step) station.classList.add('active');
  });
}

function openCheckout(){
  if(getCartCount() === 0){
    showToast('Ton panier est vide — ajoute un article avant de commander');
    return;
  }
  renderCheckoutSummary();
  setStep(1);
  checkoutOverlay.classList.add('open');
  closeCartDrawer();
}

function closeCheckout(){
  checkoutOverlay.classList.remove('open');
}

function renderCheckoutSummary(){
  const items = getCartDetails();
  document.getElementById('checkoutSummary').innerHTML = items.map(item => `
    <div class="summary-line">
      <span>${item.name} <span class="s-qty">×${item.qty}</span></span>
      <span>${formatFCFA(item.lineTotal)}</span>
    </div>
  `).join('');
  const total = getCartTotal();
  document.getElementById('checkoutTotal').textContent = formatFCFA(total);
  document.getElementById('waveAmount').textContent = formatFCFA(total);
}

document.getElementById('goToCheckout').addEventListener('click', openCheckout);
document.getElementById('closeCheckout').addEventListener('click', closeCheckout);

// Étape 1 -> 2
document.getElementById('toStep2').addEventListener('click', ()=> setStep(2));
document.getElementById('backToStep1').addEventListener('click', ()=> setStep(1));

// Étape 2 -> 3 (validation adresse)
document.getElementById('addressForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  orderAddress = {
    fullName: document.getElementById('fullName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    city: document.getElementById('city').value.trim(),
    neighborhood: document.getElementById('neighborhood').value.trim(),
    addressDetails: document.getElementById('addressDetails').value.trim(),
    addressNote: document.getElementById('addressNote').value.trim()
  };
  setStep(3);
});

document.getElementById('backToStep2').addEventListener('click', ()=> setStep(2));

// Copier le numéro Wave
document.getElementById('copyWaveNumber').addEventListener('click', ()=>{
  navigator.clipboard.writeText(WAVE_NUMBER).then(()=>{
    showToast('Numéro Wave copié !');
  }).catch(()=>{
    showToast('Numéro : ' + WAVE_NUMBER);
  });
});

// Lien "Ouvrir Wave" — tentative de deep-link, sinon affichage du numéro
document.getElementById('openWaveApp').href = `https://wave.com/pay/?phone=${WHATSAPP_NUMBER}`;

// Étape 3 -> 4 (validation paiement)
document.getElementById('paymentForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const waveRef = document.getElementById('waveRef').value.trim();
  if(!waveRef){
    showToast('Merci d\'indiquer la référence de ta transaction Wave');
    return;
  }

  orderId = 'SOLEYA-' + Date.now().toString().slice(-6);
  const total = getCartTotal();
  const items = getCartDetails();

  // Récap visuel
  document.getElementById('confirmName').textContent = orderAddress.fullName;
  document.getElementById('confirmOrderId').textContent = '#' + orderId;
  document.getElementById('confirmRecap').innerHTML = `
    <div>📦 <strong>${items.reduce((s,i)=>s+i.qty,0)} article(s)</strong> — ${formatFCFA(total)}</div>
    <div>📍 ${orderAddress.neighborhood}, ${orderAddress.city}</div>
    <div>📞 ${orderAddress.phone}</div>
    <div>💳 Référence Wave : <strong>${waveRef}</strong></div>
  `;

  // Construire le message WhatsApp
  const lines = [
    `🛍️ *Nouvelle commande SOLEYA* #${orderId}`,
    ``,
    `👤 Client : ${orderAddress.fullName}`,
    `📞 Téléphone : ${orderAddress.phone}`,
    `📍 Adresse : ${orderAddress.addressDetails}, ${orderAddress.neighborhood}, ${orderAddress.city}`,
    orderAddress.addressNote ? `📝 Note : ${orderAddress.addressNote}` : null,
    ``,
    `🧾 Articles :`,
    ...items.map(i => `• ${i.name} ×${i.qty} — ${formatFCFA(i.lineTotal)}`),
    ``,
    `💰 Total : ${formatFCFA(total)}`,
    `💳 Référence paiement Wave : ${waveRef}`
  ].filter(Boolean);

  const whatsappMessage = encodeURIComponent(lines.join('\n'));
  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
  document.getElementById('sendWhatsappBtn').href = whatsappURL;
  document.getElementById('sendWhatsappBtn').onclick = ()=> window.open(whatsappURL, '_blank');

  setStep(4);
  // Vider le panier après confirmation
  cart = [];
  renderCart();
});

document.getElementById('closeConfirm').addEventListener('click', closeCheckout);

// ===========================
// Bouton flottant WhatsApp + footer
// ===========================
const genericWhatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour SOLEYA, je voudrais passer une commande 🙂')}`;
document.getElementById('whatsappFloat').href = genericWhatsappURL;
document.getElementById('footerWhatsapp').href = genericWhatsappURL;
document.getElementById('footerWhatsapp').target = '_blank';

// ===========================
// Préchargeur
// ===========================
window.addEventListener('load', ()=>{
  const pre = document.getElementById('preloader');
  setTimeout(()=>{
    pre.classList.add('done');
    setTimeout(()=> pre.style.display = 'none', 900);
  }, 500);
});

// ===========================
// Header : masquer au scroll vers le bas
// ===========================
let lastScroll = 0;
const header = document.getElementById('header');
window.addEventListener('scroll', ()=>{
  const current = window.scrollY;
  if(current > lastScroll && current > 200){
    header.classList.add('hide');
  } else {
    header.classList.remove('hide');
  }
  lastScroll = current;
}, { passive:true });

// ===========================
// Reveal au scroll
// ===========================
const revealEls = document.querySelectorAll('[data-reveal]');
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry =>{
    if(entry.isIntersecting){
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold:0.15 });
revealEls.forEach(el => observer.observe(el));

// Apparition en cascade des cartes produit
const cardObserver = new IntersectionObserver((entries)=>{
  entries.forEach((entry, i)=>{
    if(entry.isIntersecting){
      entry.target.style.transition = `opacity .6s var(--ease) ${i*0.05}s, transform .6s var(--ease) ${i*0.05}s`;
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold:0.1 });

document.querySelectorAll('.product-card').forEach(card =>{
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  cardObserver.observe(card);
});

// ===========================
// Tilt léger sur l'image héro
// ===========================
const heroImg = document.getElementById('heroImg');
const heroFrame = document.querySelector('.hero-image-frame');
if(heroFrame){
  heroFrame.addEventListener('mousemove', (e)=>{
    const rect = heroFrame.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroImg.style.transform = `scale(1.06) rotate(${x*2}deg) translate(${x*10}px, ${y*10}px)`;
  });
  heroFrame.addEventListener('mouseleave', ()=>{
    heroImg.style.transform = '';
  });
}

// Initialiser l'affichage du panier
renderCart();