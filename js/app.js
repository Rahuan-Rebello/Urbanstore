// UrbanStore — lógica e interações da aplicação.
const $ = s => document.querySelector(s), money = n => n.toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL'
}), pic = id => 'https://images.unsplash.com/' + id + '?w=600&auto=format&fit=crop';
const original = [{
        id: '1', name: 'Sneaker Street 01', price: 249.9, cat: 'Calçados', img: pic('photo-1549298916-b41d501d3772')
    }, {
        id: '2', name: 'Camiseta Essential', price: 89.9, cat: 'Roupas', img: pic('photo-1521572163474-6864f9cf17ab')
    }, {
        id: '3', name: 'Mochila Transit', price: 179.9, cat: 'Acessórios', img: pic('photo-1553062407-98eeb64c6a62')
    }, {
        id: '4', name: 'Tênis Motion', price: 299.9, cat: 'Calçados', img: pic('photo-1542291026-7eec264c27ff')
    }, {
        id: '5', name: 'Relógio Minimal', price: 189.9, cat: 'Acessórios', img: pic('photo-1523275335684-37898b6baf30')
    }, {
        id: '6', name: 'Moletom Urban', price: 159.9, cat: 'Roupas', img: pic('photo-1556821840-3a63f95609a7')
    }];
let products = JSON.parse(localStorage.getItem('us-products') || 'null') || structuredClone(original), cart = JSON.parse(localStorage.getItem('us-cart') || '{}'), fav = JSON.parse(localStorage.getItem('us-fav') || '[]'), only = false, discount = 0;
function persist() {
    localStorage.setItem('us-products', JSON.stringify(products));
    localStorage.setItem('us-cart', JSON.stringify(cart));
    localStorage.setItem('us-fav', JSON.stringify(fav));
}
function button(t, f) {
    const b = document.createElement('button');
    b.textContent = t;
    b.onclick = f;
    return b;
}
function el(tag, t, cls) {
    const e = document.createElement(tag);
    e.textContent = t;
    if (cls)
        e.className = cls;
    return e;
}
function render() {
    const root = $('#products');
    root.replaceChildren();
    let list = products.filter(p => p.name.toLowerCase().includes($('#search').value.toLowerCase()) && (!$('#category').value || p.cat === $('#category').value) && (!only || fav.includes(p.id)));
    if ($('#price').value)
        list.sort((a, b) => $('#price').value === 'asc' ? a.price - b.price : b.price - a.price);
    if (!list.length)
        root.append(el('p', 'Nenhum produto encontrado.'));
    for (const p of list) {
        const a = el('article', '', 'card product');
        if (p.img) {
            const im = document.createElement('img');
            im.src = p.img;
            im.alt = p.name;
            im.loading = 'lazy';
            a.append(im);
        }
        else
            a.append(el('div', '▧', 'big'));
        a.append(el('small', p.cat), el('h3', p.name), el('strong', money(p.price)));
        const row = el('div', '', 'row');
        row.append(button('Adicionar', () => {
            cart[p.id] = (cart[p.id] || 0) + 1;
            persist();
            renderCart();
        }), button(fav.includes(p.id) ? '♥' : '♡', () => {
            fav = fav.includes(p.id) ? fav.filter(x => x !== p.id) : [...fav, p.id];
            persist();
            render();
        }));
        a.append(row);
        root.append(a);
    }
    renderCart();
}
function total() {
    return products.reduce((n, p) => n + p.price * (cart[p.id] || 0), 0) * (1 - discount);
}
function renderCart() {
    const root = $('#lines');
    root.replaceChildren();
    let count = 0;
    for (const p of products) {
        const n = cart[p.id] || 0;
        if (!n)
            continue;
        count += n;
        const row = el('div', '', 'cartline row between');
        row.append(el('span', p.name + ' · ' + money(p.price * n)), button('−', () => {
            cart[p.id] = Math.max(0, n - 1);
            persist();
            renderCart();
        }), el('strong', n), button('+', () => {
            cart[p.id] = n + 1;
            persist();
            renderCart();
        }));
        root.append(row);
    }
    if (!count)
        root.append(el('p', 'Sua sacola está vazia.'));
    $('#count').textContent = count;
    $('#total').textContent = money(total());
    $('#checkout').disabled = !count;
}
for (const id of ['#search', '#category', '#price'])
    $(id).oninput = render;
$('#onlyFav').onclick = () => {
    only = !only;
    $('#onlyFav').textContent = only ? '♥ Favoritos' : '♡ Favoritos';
    render();
};
$('#openCart').onclick = () => $('#cart').showModal();
$('#closeCart').onclick = () => $('#cart').close();
$('#couponForm').onsubmit = e => {
    e.preventDefault();
    discount = $('#coupon').value.trim().toUpperCase() === 'URBAN10' ? .1 : 0;
    $('#couponStatus').textContent = discount ? 'Cupom aplicado!' : 'Cupom inválido.';
    renderCart();
};
$('#checkout').onclick = () => {
    const msg = 'Pedido demonstrativo UrbanStore:\n' + products.filter(p => cart[p.id]).map(p => `${cart[p.id]}x ${p.name}`).join('\n') + '\nTotal: ' + money(total());
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
};
$('#admin').onsubmit = e => {
    e.preventDefault();
    products.push({
        id: crypto.randomUUID(), name: $('#pname').value, price: Number($('#pprice').value), cat: $('#pcat').value
    });
    persist();
    e.target.reset();
    render();
};
$('#reset').onclick = () => {
    products = structuredClone(original);
    discount = 0;
    $('#coupon').value = '';
    $('#couponStatus').textContent = '';
    cart = {};
    fav = [];
    persist();
    render();
};
render();
