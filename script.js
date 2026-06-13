// Global App Management
const App = {
    cart: [],

    init() {
        this.loadCart();
        this.updateCartBadge();
        this.bindGlobalEvents();
        this.highlightActiveNav();
    },

    loadCart() {
        const stored = localStorage.getItem('tech_store_cart');
        this.cart = stored ? JSON.parse(stored) : [];
    },

    saveCart() {
        localStorage.setItem('tech_store_cart', JSON.stringify(this.cart));
        this.updateCartBadge();
    },

    addToCart(id, name, price, type) {
        const existing = this.cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            this.cart.push({ id, name, price, type, quantity: 1 });
        }
        this.saveCart();
        alert(`${name} added to shopping cart!`);
    },

    updateCartBadge() {
        const countBadge = document.getElementById('cart-count');
        if (countBadge) {
            const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            countBadge.textContent = totalItems;
        }
    },

    highlightActiveNav() {
        const currentPath = window.location.pathname.split("/").pop();
        document.querySelectorAll('.nav-links a').forEach(link => {
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('active');
            }
        });
    },

    bindGlobalEvents() {
        // Event delegation for dynamic Add-to-Cart clicks
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('js-add-to-cart')) {
                const btn = e.target;
                this.addToCart(
                    btn.dataset.id,
                    btn.dataset.name,
                    parseFloat(btn.dataset.price),
                    btn.dataset.type
                );
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
