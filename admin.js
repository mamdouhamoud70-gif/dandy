// js/admin.js
import { db, collection, addDoc, getDocs, deleteDoc, doc } from './firebase.js';

const form = document.getElementById('add-product-form');

// إضافة منتج
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        await addDoc(collection(db, "products"), {
            name: document.getElementById('p-name').value,
            price: document.getElementById('p-price').value,
            image: document.getElementById('p-img').value,
            category: document.getElementById('p-category').value,
            timestamp: Date.now()
        });
        alert("تمت إضافة المنتج بنجاح! ✨");
        form.reset();
        location.reload(); // لتحديث القائمة
    } catch (error) {
        console.error("Error adding document: ", error);
    }
});