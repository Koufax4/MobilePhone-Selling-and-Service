'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // --- PRELOADER ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        });
    }

    // --- STICKY HEADER ---
    const header = document.querySelector("[data-header]");
    if (header) {
        window.addEventListener("scroll", () => {
            header.classList.toggle("active", window.scrollY > 50);
        });
    }

    // --- MOBILE NAVIGATION ---
    const navToggler = document.querySelector(".nav-open-btn");
    const navbar = document.querySelector(".navbar");
    if (navToggler && navbar) {
        navToggler.addEventListener("click", () => {
            navbar.classList.toggle("active");
            navToggler.classList.toggle("active");
        });
    }

    // --- ON-SCROLL REVEAL ANIMATION ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // --- CART LOGIC (CENTRALIZED) ---
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    // Function to update the cart icon counter
    function updateCartIcon() {
        const cartCountElement = document.querySelector('.cart-item-count');
        if (cartCountElement) {
            cartCountElement.textContent = cartItems.length;
        }
    }

    // Function to update the totals on the cart page
    function updateCartTotals() {
        const total = cartItems.reduce((sum, item) => sum + item.price, 0);
        const subtotalElem = document.getElementById('subTotalPrice');
        const totalElem = document.getElementById('totalPrice');
        if (subtotalElem && totalElem) {
            subtotalElem.textContent = `$${total.toFixed(2)}`;
            totalElem.textContent = `$${total.toFixed(2)}`;
        }
    }
    
    // Function to generate and display cart items on the cart page
    function generateCartItems() {
        const container = document.getElementById('cartItemsContainer');
        if (!container) return; // Only run if on the cart page

        container.innerHTML = '';
        if (cartItems.length === 0) {
            container.innerHTML = `<p style="text-align: center; grid-column: 1 / -1; padding: 40px 0;">Your cart is currently empty.</p>`;
        } else {
            cartItems.forEach((item, index) => {
                const itemHTML = `
                    <div class="cart-item">
                        <div class="cart-item-img"><img src="${item.image}" alt="${item.name}"></div>
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <p>Price: $${item.price.toFixed(2)}</p>
                        </div>
                        <div class="cart-item-quantity"><input type="number" value="1" min="1"></div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <button class="cart-item-remove" onclick="removeCartItem(${index})"><i class='bx bx-trash'></i></button>
                    </div>
                `;
                container.innerHTML += itemHTML;
            });
        }
        updateCartTotals();
    }

    // --- GLOBAL FUNCTIONS (accessible from HTML) ---

    // Add item to cart
    window.addCartItems = function(item) {
        cartItems.push(item);
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        alert(`${item.name} has been added to your cart!`);
        updateCartIcon();
    }

    // Remove item from cart
    window.removeCartItem = function(index) {
        cartItems.splice(index, 1);
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        generateCartItems(); // Re-render the cart list
        updateCartIcon(); // Update the icon counter
    }

    // --- PRODUCT MODAL (POP-UP) ---
    const modalOverlay = document.getElementById('productModal');
    if (modalOverlay) {
        const modalCloseBtn = modalOverlay.querySelector('.modal-close');

        window.openModal = function(productData) {
            document.getElementById('modalImage').src = productData.image;
            document.getElementById('modalTitle').textContent = productData.name;
            document.getElementById('modalPrice').textContent = `$${productData.price.toFixed(2)}`;
            document.getElementById('modalDescription').textContent = productData.description;
            
            const addToCartBtn = document.getElementById('modalAddToCartBtn');
            addToCartBtn.onclick = () => {
                addCartItems(productData);
                closeModal();
            };

            modalOverlay.classList.add('active');
        }

        function closeModal() {
            modalOverlay.classList.remove('active');
        }

        modalCloseBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // --- INITIALIZATION ---
    updateCartIcon(); // Update cart icon on every page load
    generateCartItems(); // If on cart page, this will generate items. If not, it will do nothing.

});