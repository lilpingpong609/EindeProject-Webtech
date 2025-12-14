"use strict";

document.addEventListener('DOMContentLoaded', () => {

    // 1. PRODUCT DATA ARRAY
    const shopItems = [
        { id: 1, image: "/assests/images/dior/slippers/11b807d7.jpeg", name: "Dior Slippers Zwart", description: "Luxe zwarte Dior slippers voor comfort met klasse.", price: 120, },
        { id: 2, image: "/assests/images/Hermes/1334bdd6.jpeg", name: "Hermes Casual Schoenen", description: "Stijlvolle Hermes schoenen, perfect voor dagelijks gebruik.", price: 120, },
        { id: 3, image: "/assests/images/loro/i1751712592722_2949_0_1.jpg", name: "Loro Piana Loafers", description: "Hoogwaardige Loro Piana instappers, symbool van discrete luxe.", price: 150, },
        { id: 4, image: "/assests/images/lv/blk_lv_Skates/0e95eae9.jpeg", name: "Louis Vuitton Skates Zwart", description: "Opvallende Louis Vuitton skates met iconisch patroon.", price: 180, },
        { id: 5, image: "/assests/images/Hermes/slippers/94324bf2.jpeg", name: "Hermes Oran Slippers", description: "De klassieke Hermes Oran slipper, tijdloos design.", price: 140, },
        { id: 6, image: "/assests/images/dior/white long shoes/4be0411e7cb08db3.jpg", name: "Dior Platte Schoenen Wit", description: "Elegante platte witte schoenen van Dior.", price: 130, },
    ];

    // 2. STATE MANAGEMENT & SELECTORS
    let cart = JSON.parse(localStorage.getItem("cart")) || {}; 
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || {};

    const productListContainer = document.getElementById('product-list-container');
    const cartTable = document.getElementById("cartTable");
    const wishlistTable = document.getElementById("wishlistTable");
    const cartTotal = document.getElementById("cartTotal");
    const wishlistTotal = document.getElementById("wishlistTotal");
    const TAX_RATE = 0.21; 

    function saveData() {
        localStorage.setItem("cart", JSON.stringify(cart));
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }

    const findItemById = (id) => shopItems.find(item => item.id === Number(id));

    // 3. WINKELMAND/WISHLIST LOGICA
    function addToCart(item) {
        const id = item.id.toString();
        if (cart[id]) {
            cart[id].quantity++;
        } else {
            cart[id] = { name: item.name, price: item.price, quantity: 1 };
        }
        renderCart();
        saveData();
    }

    function toggleWishlist(item) {
        const id = item.id.toString();
        
        if (wishlist[id]) {
            delete wishlist[id];
        } else {
            wishlist[id] = { name: item.name, price: item.price };
        }
        
        renderWishlist(); 
        updateProductHearts(); 
        saveData();
    }
    
    // Functie om de knop op alle productkaarten correct te tonen
    function updateProductHearts() {
        document.querySelectorAll('.add-to-wishlist-btn').forEach(button => {
            const id = button.dataset.id; 
            if (wishlist[id]) {
                button.innerHTML = '❤️'; 
                button.classList.add('wishlisted'); 
                button.title = 'Verwijder van wishlist'; 
            } else {
                button.innerHTML = '🤍'; 
                button.classList.remove('wishlisted');
                button.title = 'Voeg toe aan wishlist';
            }
        });
    }


    // 4. RENDERING FUNCTIES
    function renderCart() {
        if (!cartTable) return; 

        cartTable.innerHTML = "";
        let total = 0;

        for (let id in cart) {
            const item = cart[id];
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            cartTable.innerHTML += `
                <tr>
                    <td>${item.name} (${item.quantity})</td>
                    <td>€${itemTotal.toFixed(2)}</td>
                    <td>
                        <button class="remove-btn" data-id="${id}">❌</button>
                    </td>
                </tr>
            `;
        }

        const netto = total / (1 + TAX_RATE); 
        const tax = total - netto; 
        
        if (document.getElementById('cart-netto')) {
            document.getElementById('cart-netto').textContent = `€${netto.toFixed(2)}`;
        }
        if (document.getElementById('cart-tax')) {
            document.getElementById('cart-tax').textContent = `€${tax.toFixed(2)}`;
        }
        if (cartTotal) {
            cartTotal.textContent = `Total: €${total.toFixed(2)}`;
        }
    }

    function renderWishlist() {
        if (!wishlistTable) return; 

        wishlistTable.innerHTML = "";
        let total = 0;

        for (let id in wishlist) {
            const item = wishlist[id];
            total += item.price;

            wishlistTable.innerHTML += `
                <tr>
                    <td>${item.name}</td>
                    <td>€${item.price.toFixed(2)}</td>
                </tr>
            `;
        }
        if (wishlistTotal) {
            wishlistTotal.textContent = `Total: €${total.toFixed(2)}`;
        }
    }


    // 5. DYNAMISCHE HTML GENERATIE (Aangepast met title en margin)
    function generateShopHTML() {
        let generatedHTML = '';

        shopItems.forEach(item => {
            const idString = item.id.toString();
            const isWishlisted = !!wishlist[idString]; 
            const buttonText = isWishlisted ? '❤️' : '🤍';
            const buttonClass = isWishlisted ? 'shop_button add-to-wishlist-btn wishlisted' : 'shop_button add-to-wishlist-btn';
            
            // Bepaal de title op basis van de status
            const buttonTitle = isWishlisted ? 'Verwijder van wishlist' : 'Voeg toe aan wishlist';

            generatedHTML += `
                <article class="product-card">
                    <div class="image-wrapper">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    
                    <h3>${item.name}</h3>
                    <p>€${item.price.toFixed(2)}</p>
                    
                    <button class="shop_button add-to-cart-btn" data-id="${item.id}"> 
                        ADD TO CART
                    </button>

                    <button class="${buttonClass}" 
                            data-id="${item.id}" 
                            title="${buttonTitle}" 
                            style="margin-top: 10px;"> 
                        ${buttonText}
                    </button>
                    
                    <p class="description">${item.description}</p>
                </article>
            `;
        });
        
        if (productListContainer) {
            productListContainer.innerHTML = generatedHTML;
        }
    }

    // 6. EVENT HANDLERS INITIALISEREN

    function initializeEventHandlers() {
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id); 
                const item = findItemById(id);
                if (item) addToCart(item);
            });
        });

        document.querySelectorAll('.add-to-wishlist-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = Number(e.target.dataset.id);
                const item = findItemById(id);
                if (item) toggleWishlist(item);
            });
        });
        
        if (cartTable) {
            cartTable.addEventListener("click", (e) => {
                if (e.target.classList.contains("remove-btn")) {
                    const id = e.target.dataset.id;
                    delete cart[id];
                    renderCart();
                    saveData();
                }
            });
        }
    }


    // 7. INITIALISATIE NA HET LADEN VAN DE PAGINA
    generateShopHTML(); 
    initializeEventHandlers();
    renderCart();   
    renderWishlist(); 
});