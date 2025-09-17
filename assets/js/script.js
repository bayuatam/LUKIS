document.addEventListener('DOMContentLoaded', () => {

    const products = [
        {
            id: 1,
            name: 'LUKIS Original',
            price: 10000,
            image: 'assets/images/product-1.jpg',
            desc: 'Lumpia ubi jalar dengan isian keju mozzarella premium.'
        },
        {
            id: 2,
            name: 'LUKIS Topping Choco',
            price: 12000,
            image: 'assets/images/product-2.jpg',
            desc: 'Lumpia ubi keju dengan siraman saus coklat spesial.'
        },
        {
            id: 3,
            name: 'LUKIS Topping Greentea',
            price: 12000,
            image: 'assets/images/product-3.jpg',
            desc: 'Lumpia ubi keju dengan lelehan saus greentea manis.'
        },
        {
            id: 4,
            name: 'LUKIS Topping Matcha Crunch',
            price: 13000,
            image: 'assets/images/product-4.jpg',
            desc: 'Lumpia ubi keju dengan saus matcha dan taburan biskuit.'
        }
    ];

    const productGrid = document.getElementById('product-grid');

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">Rp ${product.price.toLocaleString('id-ID')}</p>
                <p class="product-desc">${product.desc}</p>
            </div>
            <a href="#" class="btn btn-whatsapp" data-product="${product.name}">Pesan via WhatsApp</a>
        `;
        productGrid.appendChild(productCard);
    });

    // Logika tombol WhatsApp
    document.querySelectorAll('.btn-whatsapp').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productName = e.target.getAttribute('data-product');
            const phoneNumber = '6281278550573';
            const message = `Halo, saya tertarik dengan produk *${productName}*. Apakah masih tersedia?`;
            const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    });

    // Logika tombol kontak WhatsApp
    const contactLink = document.getElementById('contact-link');
    contactLink.addEventListener('click', (e) => {
        e.preventDefault();
        const phoneNumber = '6281278550573';
        const message = `Halo LUKIS Store, saya memiliki pertanyaan.`;
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    });
});