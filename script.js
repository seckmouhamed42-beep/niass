const products = [
    { name: "Parfums de Luxe", image: "image/WhatsApp Image 2026-04-22 at 13.21.24.jpeg", price: "Prix Abordable" },
    { name: "Collection Fragrances", image: "image/WhatsApp Image 2026-04-22 at 13.21.24 (1).jpeg", price: "Prix Abordable" },
    { name: "Senteurs Exquises", image: "image/WhatsApp Image 2026-04-22 at 13.21.24 (2).jpeg", price: "Prix Abordable" },
    { name: "Parfums Homme & Femme", image: "image/WhatsApp Image 2026-04-22 at 13.21.24 (3).jpeg", price: "Prix Abordable" },
    { name: "Déo Dove Original", image: "image/WhatsApp Image 2026-04-22 at 13.21.24 (4).jpeg", price: "Prix Abordable" },
    { name: "Thiouray Woud 1", image: "image/WhatsApp Image 2026-04-22 at 13.21.24 (5).jpeg", price: "Prix Abordable" },
    { name: "Thiouray Woud 2", image: "image/WhatsApp Image 2026-04-22 at 13.21.24.jpeg", price: "Prix Abordable" }
];

const container = document.getElementById('product-container');
const phoneNumber = "221773083969";

// Fonction pour afficher les produits
products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">${product.price}</p>
    `;

    // Action au clic
    card.addEventListener('click', () => {
        const message = encodeURIComponent(`Bonjour Niass, je suis intéressé par le produit : ${product.name}`);
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    });

    container.appendChild(card);
});