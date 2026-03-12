/** 1. CONSTANTS & DATA **/
const APP_DATA = {
    mobiles: [
        { id: 1, brand: 'Samsung', model: 'S24 Ultra', price: 'Rs 399,999', image: 'images/mobile.jpg', specs: { processor: 'Snapdragon 8 Gen 3', ram: '12GB', battery: '5000mAh', camera: '200MP Main', display: '6.8" AMOLED' }},
        { id: 2, brand: 'Xiaomi', model: '14 Ultra', price: 'Rs 349,999', image: 'images/mobile.jpg', specs: { processor: 'Snapdragon 8 Gen 3', ram: '16GB', battery: '5000mAh', camera: '50MP Quad', display: '6.73" LTPO' }},
        { id: 3, brand: 'Infinix', model: 'Zero 30 5G', price: 'Rs 99,999', image: 'images/mobile.jpg', specs: { processor: 'Dimensity 8020', ram: '12GB', battery: '5000mAh', camera: '108MP', display: '6.78" AMOLED' }},
        { id: 4, brand: 'Realme', model: 'GT 5 Pro', price: 'Rs 150,000', image: 'images/mobile.jpg', specs: { processor: 'Snapdragon 8 Gen 3', ram: '16GB', battery: '5400mAh', camera: '50MP Periscope', display: '6.78" OLED' }},
        { id: 5, brand: 'Tecno', model: 'Phantom V Flip', price: 'Rs 199,999', image: 'images/mobile.jpg', specs: { processor: 'Dimensity 8050', ram: '8GB', battery: '4000mAh', camera: '64MP', display: '6.9" Foldable' }},
        { id: 6, brand: 'Infinix', model: 'Note 40 Pro', price: 'Rs 79,999', image: 'images/mobile.jpg', specs: { processor: 'Helio G99 Ultimate', ram: '8GB', battery: '5000mAh', camera: '108MP', display: '6.78" Curved' }},
        { id: 7, brand: 'Realme', model: '12 Pro+', price: 'Rs 125,000', image: 'images/mobile.jpg', specs: { processor: 'Snapdragon 7s Gen 2', ram: '12GB', battery: '5000mAh', camera: '64MP Periscope', display: '6.7" OLED' }},
        { id: 8, brand: 'Tecno', model: 'Camon 30 Premier', price: 'Rs 115,000', image: 'images/mobile.jpg', specs: { processor: 'Dimensity 8200', ram: '12GB', battery: '5000mAh', camera: '50MP Triple', display: '6.77" LTPO' }},
        { id: 9, brand: 'Samsung', model: 'A55 5G', price: 'Rs 135,000', image: 'images/mobile.jpg', specs: { processor: 'Exynos 1480', ram: '8GB', battery: '5000mAh', camera: '50MP', display: '6.6" Super AMOLED' }},
        { id: 10, brand: 'Xiaomi', model: 'Redmi Note 13 Pro+', price: 'Rs 118,000', image: 'images/mobile.jpg', specs: { processor: 'Dimensity 7200 Ultra', ram: '12GB', battery: '5000mAh', camera: '200MP', display: '6.67" OLED' }},
        { id: 11, brand: 'Infinix', model: 'Hot 40 Pro', price: 'Rs 45,000', image: 'images/mobile.jpg', specs: { processor: 'Helio G99', ram: '8GB', battery: '5000mAh', camera: '108MP', display: '6.78" IPS' }},
        { id: 12, brand: 'Realme', model: 'C67', price: 'Rs 39,999', image: 'images/mobile.jpg', specs: { processor: 'Snapdragon 685', ram: '8GB', battery: '5000mAh', camera: '108MP', display: '6.72" 90Hz' }},
        { id: 13, brand: 'Tecno', model: 'Spark 20 Pro+', price: 'Rs 52,000', image: 'images/mobile.jpg', specs: { processor: 'Helio G99', ram: '8GB', battery: '5000mAh', camera: '108MP', display: '6.78" Curved' }},
        { id: 14, brand: 'Samsung', model: 'Z Fold 5', price: 'Rs 599,000', image: 'images/mobile.jpg', specs: { processor: 'Snapdragon 8 Gen 2', ram: '12GB', battery: '4400mAh', camera: '50MP', display: '7.6" Foldable' }},
        { id: 15, brand: 'Vivo', model: 'V30 Pro', price: 'Rs 165,000', image:'images/mobile.jpg', specs: { processor: 'Dimensity 8200', ram: '12GB', battery: '5000mAh', camera: '50MP ZEISS', display: '6.78" AMOLED' }},
        { id: 16, brand: 'Oppo', model: 'Reno 11', price: 'Rs 129,999', image: 'images/mobile.jpg', specs: { processor: 'Dimensity 7050', ram: '12GB', battery: '5000mAh', camera: '50MP', display: '6.7" OLED' }},
        { id: 17, brand: 'Infinix', model: 'Smart 8', price: 'Rs 22,000', image: 'images/mobile.jpg', specs: { processor: 'Unisoc T606', ram: '4GB', battery: '5000mAh', camera: '13MP', display: '6.6" 90Hz' }},
        { id: 18, brand: 'Realme', model: 'Narzo 60', price: 'Rs 55,000', image: 'images/mobile.jpg', specs: { processor: 'Dimensity 6020', ram: '8GB', battery: '5000mAh', camera: '64MP', display: '6.43" AMOLED' }},
        { id: 19, brand: 'Tecno', model: 'Pova 6 Pro', price: 'Rs 65,000', image: 'images/mobile.jpg', specs: { processor: 'Dimensity 6080', ram: '12GB', battery: '6000mAh', camera: '108MP', display: '6.78" AMOLED' }},
        { id: 20, brand: 'Samsung', model: 'S23 FE', price: 'Rs 185,000', image: 'images/mobile.jpg', specs: { processor: 'Exynos 2200', ram: '8GB', battery: '4500mAh', camera: '50MP', display: '6.4" Dynamic AMOLED' }}
    ],
    fallbackImg: 'https://via.placeholder.com/300x400?text=Mobile+Image',
    slideInterval: 4000
};

/** 2. APP STATE **/
let state = {
    selectedBrands: JSON.parse(localStorage.getItem('brands')) || [],
    compareList: JSON.parse(localStorage.getItem('compare')) || [],
    currentSlide: 0,
    searchTerm: ''
};

const saveState = () => {
    localStorage.setItem('brands', JSON.stringify(state.selectedBrands));
    localStorage.setItem('compare', JSON.stringify(state.compareList));
    updateCompareBadge();
};

/** 3. CORE UTILITIES **/
const parsePrice = (str) => parseInt(str.replace(/[^\d]/g, "")) || 0;

const debounce = (func, delay = 300) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
};

const showToast = (msg, isError = false) => {
    const t = document.getElementById('toast');
    const msgEl = document.getElementById('toastMessage');
    if (!t || !msgEl) return;
    msgEl.innerText = msg;
    t.style.borderLeftColor = isError ? '#ef4444' : '#3b82f6';
    t.classList.remove('translate-x-[150%]');
    setTimeout(() => t.classList.add('translate-x-[150%]'), 3000);
};

/** 4. NAVIGATION & VIEW LOGIC **/
const showView = (viewName) => {
    document.querySelectorAll('.page-view').forEach(v => v.classList.add('hidden'));
    
    const slideshow = document.getElementById('slideshow-container');
    const sidebar = document.getElementById('sidebar-container');
    
    const isHome = viewName === 'home';
    if (slideshow) slideshow.classList.toggle('hidden', !isHome);
    if (sidebar) sidebar.classList.toggle('hidden', !isHome);

    const target = document.getElementById(`${viewName}View`);
    if (target) {
        target.classList.remove('hidden');
        if (viewName === 'compare') renderCompareView();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

const resetApp = () => {
    state.selectedBrands = [];
    state.compareList = [];
    state.searchTerm = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('sortOrder').value = 'default';
    saveState();
    initBrands();
    renderModels();
    showView('home');
    showToast("Application Reset");
};

/** 5. RENDERING ENGINE **/
function renderModels() {
    const grid = document.getElementById('modelGrid');
    const emptyState = document.getElementById('emptyState');
    if (!grid) return;

    const sort = document.getElementById('sortOrder').value;
    const min = parseInt(document.getElementById('minPrice').value) || 0;
    const max = parseInt(document.getElementById('maxPrice').value) || Infinity;

    let filtered = APP_DATA.mobiles.filter(m => {
        const matchesBrand = state.selectedBrands.length === 0 || state.selectedBrands.includes(m.brand);
        const term = state.searchTerm.trim().toLowerCase(); 
        const fullName = `${m.brand} ${m.model}`.toLowerCase();
        
        const matchesSearch = fullName.includes(term);
        const p = parsePrice(m.price);
        return matchesBrand && matchesSearch && p >= min && p <= max;
    });

    if (sort === 'lowHigh') filtered.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    if (sort === 'highLow') filtered.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));

    grid.innerHTML = filtered.map(m => `
        <article class="product-card bg-white rounded-[2.5rem] p-6 border border-slate-100 animate-slide-up cursor-pointer" 
                 data-action="details" data-id="${m.id}" tabindex="0">
            <div class="h-48 bg-slate-50 rounded-3xl flex items-center justify-center p-6 mb-6">
                <img src="${m.image}" alt="${m.brand} ${m.model}" loading="lazy" onerror="this.onerror=null; this.src='${APP_DATA.fallbackImg}'" class="max-h-full object-contain">
            </div>
            <span class="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2 block">${m.brand}</span>
            <h3 class="font-black text-slate-800 text-base line-clamp-1">${m.brand} ${m.model}</h3>
            <p class="text-xl font-black mt-4 text-slate-900">${m.price}</p>
        </article>
    `).join('');

    if (emptyState) emptyState.classList.toggle('hidden', filtered.length > 0);
}

function showDetails(id) {
    const m = APP_DATA.mobiles.find(i => i.id == id);
    if (!m) return showToast("Product not found", true);

    const suggestions = document.getElementById('suggestionBox');
    if (suggestions) suggestions.classList.add('hidden');
    
    document.getElementById('specContent').innerHTML = `
        <div class="bg-white rounded-[3rem] shadow-2xl overflow-hidden p-8 md:p-20">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div class="bg-slate-50 rounded-[3rem] flex items-center justify-center p-12">
                    <img src="${m.image}" onerror="this.onerror=null; this.src='${APP_DATA.fallbackImg}'" class="max-h-[450px] drop-shadow-2xl">
                </div>
                <div class="flex flex-col justify-center">
                    <span class="text-blue-600 font-black uppercase tracking-widest mb-4">${m.brand} Official</span>
                    <h1 class="text-5xl font-black text-slate-900 leading-tight mb-4">${m.brand} ${m.model}</h1>
                    <p class="text-4xl font-black text-blue-600">${m.price}</p>
                    <div class="mt-12 flex flex-col sm:flex-row gap-4">
                        <button data-action="compare-add" data-id="${m.id}" class="flex-1 bg-orange-500 text-white font-black py-6 rounded-2xl shadow-xl hover:bg-orange-600 transition-all active:scale-95">Compare Specs</button>
                        <button data-action="buy-start" data-id="${m.id}" class="flex-1 bg-blue-600 text-white font-black py-6 rounded-2xl shadow-xl hover:bg-blue-700 transition-all active:scale-95">Buy Now</button>
                    </div>
                </div>
            </div>
            <div class="mt-20">
                <h2 class="text-3xl font-black mb-12 text-slate-800 border-b pb-6">Technical Specifications</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    ${Object.entries(m.specs).map(([key, val]) => `
                        <div class="flex justify-between items-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
                            <span class="text-[11px] font-black uppercase text-slate-400 tracking-wider">${key}</span>
                            <span class="text-sm font-bold text-slate-800">${val}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    showView('spec');
}

/** 6. COMPARISON SYSTEM **/
function addToCompare(id) {
    const m = APP_DATA.mobiles.find(i => i.id == id);
    if (state.compareList.some(i => i.id == id)) return showToast("Already in comparison", true);
    if (state.compareList.length >= 4) return showToast("Limit reached (Max 4)", true);
    
    state.compareList.push(m);
    saveState();
    showToast(`${m.brand} ${m.model} added to compare`);
}

function removeFromCompare(id) {
    state.compareList = state.compareList.filter(i => i.id != id);
    saveState();
    renderCompareView();
}

function updateCompareBadge() {
    const badge = document.getElementById('compareBadge');
    if (!badge) return;
    badge.innerText = state.compareList.length;
    badge.classList.toggle('hidden', state.compareList.length === 0);
}

function renderCompareView() {
    const grid = document.getElementById('compareGrid');
    const table = document.getElementById('compareSpecsTable');
    if (!grid || !table) return;
    
    if (state.compareList.length === 0) {
        grid.innerHTML = `<div class="col-span-full py-20 text-center font-bold text-slate-400">No mobiles selected for comparison.</div>`;
        table.classList.add('hidden');
        return;
    }

    grid.innerHTML = state.compareList.map(m => `
        <div class="bg-white p-6 rounded-[2rem] border relative group">
            <button data-action="compare-remove" data-id="${m.id}" class="absolute top-4 right-4 bg-red-50 text-red-500 w-8 h-8 rounded-full flex items-center justify-center font-bold hover:bg-red-500 hover:text-white transition-colors">✕</button>
            <div class="h-32 flex items-center justify-center mb-4">
                <img src="${m.image}" onerror="this.onerror=null; this.src='${APP_DATA.fallbackImg}'" class="max-h-full object-contain">
            </div>
            <h4 class="text-center font-black text-slate-800 text-sm">${m.brand} ${m.model}</h4>
            <p class="text-center text-blue-600 font-bold text-xs mt-2">${m.price}</p>
        </div>
    `).join('');

    table.classList.remove('hidden');
    const specKeys = Object.keys(APP_DATA.mobiles[0].specs);
    const rows = document.getElementById('specsRows');
    
    rows.innerHTML = specKeys.map(key => `
        <div class="grid grid-cols-4 border-b last:border-0">
            <div class="p-6 bg-slate-50 font-black text-[10px] uppercase text-slate-400 border-r flex items-center col-span-1">${key}</div>
            ${state.compareList.map(m => `<div class="p-6 text-xs font-bold text-slate-700 border-r last:border-0 flex items-center">${m.specs[key]}</div>`).join('')}
        </div>
    `).join('');
}

/** 7. SEARCH & SIDEBAR **/
function initBrands() {
    const filters = document.getElementById('verticalBrandFilters');
    if (!filters) return;
    const brands = [...new Set(APP_DATA.mobiles.map(m => m.brand))];
    filters.innerHTML = brands.map(b => `
        <button data-action="filter-brand" data-value="${b}" 
                class="w-full text-left px-6 py-4 rounded-2xl border-2 transition-all font-bold text-xs mb-2 flex justify-between items-center ${
                    state.selectedBrands.includes(b) ? 'brand-btn-active' : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200'
                }">
            ${b} <span>${state.selectedBrands.includes(b) ? '✓' : ''}</span>
        </button>
    `).join('');
}

const handleSearch = debounce((val) => {
    state.searchTerm = val.toLowerCase();
    const box = document.getElementById('suggestionBox');
    if (!box) return;
    
    const term = state.searchTerm.trim();
    if (term.length < 2) {
        box.classList.add('hidden');
        renderModels();
        return;
    }

    const matches = APP_DATA.mobiles.filter(m => {
        const fullName = `${m.brand} ${m.model}`.toLowerCase();
        return fullName.includes(term);
    }).slice(0, 5);

    if (matches.length > 0) {
        box.classList.remove('hidden');
        box.innerHTML = matches.map(m => `
            <div data-action="details" data-id="${m.id}" class="p-4 hover:bg-blue-50 cursor-pointer flex items-center gap-5 border-b last:border-0 transition-colors">
                <img src="${m.image}" onerror="this.onerror=null; this.src='${APP_DATA.fallbackImg}'" class="h-10 w-10 object-contain">
                <div>
                    <p class="text-sm font-black text-slate-800">${m.brand} ${m.model}</p>
                    <p class="text-[10px] text-blue-500 uppercase font-bold">${m.brand}</p>
                </div>
            </div>`).join('');
    } else {
        box.classList.add('hidden');
    }
    renderModels();
});

/** 8. EVENT DELEGATION (Click & Submit) **/
document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    const id = target.dataset.id;
    const val = target.dataset.value;

    switch (action) {
        case 'details': showDetails(id); break;
        case 'filter-brand': 
            state.selectedBrands = state.selectedBrands.includes(val) 
                ? state.selectedBrands.filter(b => b !== val) 
                : [...state.selectedBrands, val];
            saveState();
            initBrands();
            renderModels();
            break;
        case 'compare-add': addToCompare(id); break;
        case 'compare-remove': removeFromCompare(id); break;
        case 'buy-start': 
            const m = APP_DATA.mobiles.find(i => i.id == id);
            document.getElementById('checkoutContent').innerHTML = `
                <div class="max-w-2xl mx-auto bg-white p-12 rounded-[3rem] shadow-2xl border">
                    <h2 class="text-3xl font-black mb-10 text-center">Secure Checkout</h2>
                    <div class="flex items-center gap-8 p-6 bg-slate-50 rounded-3xl mb-10 border border-blue-100">
                        <img src="${m.image}" onerror="this.onerror=null; this.src='${APP_DATA.fallbackImg}'" class="h-24">
                        <div><p class="text-xl font-black">${m.brand} ${m.model}</p><p class="text-blue-600 font-bold">${m.price}</p></div>
                    </div>
                    <form id="orderForm" class="space-y-4">
                        <input type="text" placeholder="Full Name" required class="w-full p-5 bg-slate-50 rounded-2xl outline-none border focus:border-blue-500">
                        <textarea placeholder="Delivery Address" required class="w-full p-5 bg-slate-50 rounded-2xl outline-none border focus:border-blue-500 h-32"></textarea>
                        <button type="submit" class="w-full bg-green-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl hover:bg-green-700 transition-all">Complete Order</button>
                    </form>
                </div>`;
            showView('buy');
            break;
    }
});

document.addEventListener('submit', (e) => {
    // Form Delegation
    if (e.target.id === 'orderForm') {
        e.preventDefault();
        showToast(`Success! Abdullah, your order is placed.`);
        resetApp();
    } else if (e.target.id === 'authForm') {
        e.preventDefault();
        const emailInput = document.getElementById('authEmail').value;
        if (!emailInput.endsWith('@gmail.com')) {
            showToast("Please provide a valid @gmail.com address", true);
            return;
        }
        showToast("Authentication Successful!");
        showView('home');
    } else if (e.target.id === 'searchForm') {
        e.preventDefault(); 
        document.getElementById('suggestionBox')?.classList.add('hidden');
        document.getElementById('searchInput')?.blur();
        handleSearch(document.getElementById('searchInput').value);
    }
});

/** 9. SLIDESHOW SYSTEM (Unchanged as requested) **/
function initSlideshow() {
    const wrapper = document.getElementById('slides-wrapper');
    const dotsContainer = document.getElementById('slides-dots');
    if (!wrapper || !dotsContainer) return;
    
    const slides = APP_DATA.mobiles.slice(0, 5);

    wrapper.innerHTML = slides.map(m => `
        <div data-action="details" data-id="${m.id}" class="min-w-full h-full cursor-pointer flex items-center justify-between px-10 md:px-32 bg-gradient-to-br from-blue-700 to-indigo-900 text-white group">
            <div class="max-w-md">
                <span class="bg-white/20 text-[10px] font-black px-4 py-1.5 rounded-full uppercase mb-6 inline-block">New Arrival</span>
                <h2 class="text-4xl md:text-6xl font-black leading-tight group-hover:translate-x-2 transition-transform">${m.brand} ${m.model}</h2>
                <p class="text-lg opacity-80 mt-6 font-medium">Experience next-gen performance.<br>Starting from ${m.price}</p>
                <button class="mt-8 bg-white text-blue-700 px-10 py-4 rounded-2xl font-black shadow-2xl">Learn More</button>
            </div>
            <img src="${m.image}" onerror="this.src='${APP_DATA.fallbackImg}'" class="h-3/4 object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] transform group-hover:scale-110 transition-transform duration-700">
        </div>
    `).join('');

    dotsContainer.innerHTML = slides.map((_, i) => `<div data-slide="${i}" class="w-2.5 h-2.5 rounded-full bg-white/30 cursor-pointer transition-all"></div>`).join('');
    
    updateSlidePos();
    setInterval(() => {
        state.currentSlide = (state.currentSlide + 1) % slides.length;
        updateSlidePos();
    }, APP_DATA.slideInterval);

    dotsContainer.onclick = (e) => {
        if(e.target.dataset.slide) {
            state.currentSlide = parseInt(e.target.dataset.slide);
            updateSlidePos();
        }
    };
}

function updateSlidePos() {
    const wrapper = document.getElementById('slides-wrapper');
    if(wrapper) wrapper.style.transform = `translateX(-${state.currentSlide * 100}%)`;
    const dots = document.querySelectorAll('#slides-dots div');
    dots.forEach((d, i) => {
        const isActive = i === state.currentSlide;
        d.className = `h-2.5 rounded-full transition-all duration-500 ${isActive ? 'w-10 bg-white' : 'w-2.5 bg-white/30'}`;
    });
}

/** 10. INITIALIZATION **/
document.addEventListener('DOMContentLoaded', () => {
    initSlideshow();
    initBrands();
    renderModels();
    updateCompareBadge();

    document.getElementById('logo').onclick = resetApp;
    document.getElementById('resetFilters').onclick = resetApp;
    document.getElementById('btnClearCompare').onclick = () => { state.compareList = []; saveState(); renderCompareView(); };
    
    document.getElementById('navLogin').onclick = () => { document.getElementById('authTitle').innerText = 'Welcome Back'; showView('auth'); };
    document.getElementById('navRegister').onclick = () => { document.getElementById('authTitle').innerText = 'Create Account'; showView('auth'); };
    document.getElementById('navCompare').onclick = () => showView('compare');
    document.getElementById('btnBackToHome').onclick = () => showView('home');
    document.getElementById('btnBackFromCompare').onclick = () => showView('home');
    
    document.getElementById('searchInput').oninput = (e) => handleSearch(e.target.value);
    document.getElementById('minPrice').oninput = renderModels;
    document.getElementById('maxPrice').oninput = renderModels;
    document.getElementById('sortOrder').onchange = renderModels;
});