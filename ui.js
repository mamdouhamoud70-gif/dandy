function toggleCart() {
    const cart = document.getElementById('side-cart');
    cart.classList.toggle('translate-x-full');
}

function toggleSearch() {
    const search = document.getElementById('search-overlay');
    search.classList.toggle('hidden');
    search.classList.toggle('flex');
}