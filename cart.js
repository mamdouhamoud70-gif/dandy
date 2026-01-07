let cart = [];

function addToCart(name, price, img) {
    cart.push({ name, price: parseFloat(price), img, id: Date.now() });
    updateCart();
    // تفتح السلة تلقائياً عند الإضافة
    document.getElementById('side-cart').classList.remove('translate-x-full');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    const itemsDiv = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total-price');
    const countSpan = document.getElementById('cart-count');
    
    itemsDiv.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        itemsDiv.innerHTML += `
            <div class="flex items-center gap-4 bg-pink-50 p-3 rounded-2xl relative border border-pink-100">
                <img src="${item.img}" class="w-16 h-16 rounded-xl object-cover">
                <div class="flex-1">
                    <h4 class="font-bold text-sm">${item.name}</h4>
                    <p class="text-pink-600 font-bold">${item.price} EGP</p>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-red-500 text-xl font-bold p-2">✕</button>
            </div>
        `;
    });

    totalSpan.innerText = `${total} EGP`;
    countSpan.innerText = cart.length;

    // واتساب
    document.getElementById('wa-order-btn').onclick = () => {
        if(cart.length === 0) return alert("السلة فاضية يا جميلة 🌸");
        let msg = "أهلاً Dandy ✨، محتاجة أطلب:%0a";
        cart.forEach(i => msg += `- ${i.name} (${i.price} EGP)%0a`);
        msg += `%0aالإجمالي: ${total} EGP`;
        window.open(`https://wa.me/201097729383?text=${msg}`);
    };
}