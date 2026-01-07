// js/search.js
const searchInput = document.getElementById('search-input');
const resultsDiv = document.getElementById('search-results');

searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const allProducts = document.querySelectorAll('.product-card'); // هنسحب المنتجات المعروضة
    
    resultsDiv.innerHTML = ''; // تصغير القائمة السابقة
    
    if(term.length > 0) {
        allProducts.forEach(product => {
            const name = product.querySelector('h3').innerText.toLowerCase();
            if(name.includes(term)) {
                const clone = product.cloneNode(true);
                clone.classList.add('scale-90', 'border-b', 'mb-2');
                resultsDiv.appendChild(clone);
            }
        });
    }
});