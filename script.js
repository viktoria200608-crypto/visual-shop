
const products = [
    // Худи и свитшоты
    {id: 1, name: "Худи черное, one size", category: "hoodie", price: 3499, images: ["hoodie1-1.jpg"]},
    {id: 2, name: "Свитшот, one size", category: "hoodie", price: 2799, images: ["hoodie2-1.jpg"]},
    {id: 3, name: "Худи коричневое, one size", category: "hoodie", price: 3999, images: ["hoodie3-1.jpg"]},
    {id: 4, name: "Свитшот, one size", category: "hoodie", price: 2599, images: ["hoodie4-1.jpg"]},

    // Футболки
    {id: 5, name: "Футболка, one size", category: "tshirt", price: 1299, images: ["tshirt1-1.jpg"]},
    {id: 6, name: "Футболка, size S", category: "tshirt", price: 1799, images: ["tshirt2-1.jpg"]},
    {id: 7, name: "Футболка, size XS", category: "tshirt", price: 1999, images: ["tshirt3-1.jpg"]},
    {id: 8, name: "Футболка кроп, size XS", category: "tshirt", price: 1499, images: ["tshirt4-1.jpg"]},

    // Джинсы
    {id: 9, name: "Джинсы, size M", category: "jeans", price: 4599, images: ["jeans1-1.jpg"]},
    {id: 10, name: "Джинсы, size S", category: "jeans", price: 4299, images: ["jeans2-1.jpg"]},
    {id: 11, name: "Джинсы, size S", category: "jeans", price: 4899, images: ["jeans3-1.jpg"]},
    {id: 12, name: "Джинсы, size XS", category: "jeans", price: 4199, images: ["jeans4-1.jpg"]},

    // Обувь
    {id: 13, name: "Кроссовки New Balance, size 37", category: "shoes", price: 5999, images: ["shoes1-1.jpg"]},
    {id: 14, name: "Кеды, size 38", category: "shoes", price: 4599, images: ["shoes2-1.jpg"]},
    {id: 15, name: "Кроссовки, size 37", category: "shoes", price: 6799, images: ["shoes3-1.jpg"]},
    {id: 16, name: "Ботинки, size 39", category: "shoes", price: 5299, images: ["shoes4-1.jpg"]},

    // Верхняя одежда
    {id: 17, name: "Пуховик, one size", category: "jacket", price: 7899, images: ["jacket1-1.jpg"]},
    {id: 18, name: "Пальто-пиджак, size M", category: "jacket", price: 7299, images: ["jacket2-1.jpg"]},
    {id: 19, name: "Бомбер, size S", category: "jacket", price: 6599, images: ["jacket3-1.jpg"]},
    {id: 20, name: "Парка, size S", category: "jacket", price: 14599, images: ["jacket4-1.jpg"]},

    // Юбки
    {id: 21, name: "Юбка, size S", category: "skirt", price: 3299, images: ["skirt1-1.jpg"]},
    {id: 22, name: "Юбка, size XS", category: "skirt", price: 2899, images: ["skirt2-1.jpg"]},
    {id: 23, name: "Юбка, size M", category: "skirt", price: 2799, images: ["skirt3-1.jpg"]},
    {id: 24, name: "Юбка, size S", category: "skirt", price: 3699, images: ["skirt4-1.jpg"]},

    // Топы
    {id: 25, name: "Топ с кружевом, size S", category: "top", price: 1599, images: ["top1-1.jpg"]},
    {id: 26, name: "Топ кроп, size XS", category: "top", price: 1799, images: ["top2-1.jpg"]},
    {id: 27, name: "Топ, size S", category: "top", price: 1999, images: ["top3-1.jpg"]},
    {id: 28, name: "Боди, size XS", category: "top", price: 2299, images: ["top4-1.jpg"]},

    // Костюмы
    {id: 29, name: "Костюм, one size", category: "suit", price: 7599, images: ["suit1-1.jpg"]},
    {id: 30, name: "Костюм, one size", category: "suit", price: 4299, images: ["suit2-1.jpg"]},
    {id: 31, name: "Костюм, one size", category: "suit", price: 5899, images: ["suit3-1.jpg"]},
    {id: 32, name: "Костюм, one size", category: "suit", price: 8999, images: ["suit4-1.jpg"]},

    // Сумки
    {id: 33, name: "Сумка", category: "bag", price: 3899, images: ["bag1-1.jpg", "bag1-2.jpg"]},
    {id: 34, name: "Рюкзак", category: "bag", price: 4599, images: ["bag2-1.jpg", "bag2-2.jpg"]},
    {id: 35, name: "Сумка", category: "bag", price: 2999, images: ["bag3-1.jpg", "bag3-2.jpg"]},
    {id: 36, name: "Рюкзак", category: "bag", price: 3299, images: ["bag4-1.jpg"]},

    // Рубашки
    {id: 37, name: "Рубашка в клетку, one size", category: "shirt", price: 3499, images: ["shirt1-1.jpg"]},
    {id: 38, name: "Рубашка в клетку, one size", category: "shirt", price: 2999, images: ["shirt2-1.jpg"]},
    {id: 39, name: "Рубашка в клетку, one size", category: "shirt", price: 3799, images: ["shirt3-1.jpg"]},
    {id: 40, name: "Рубашка в клетку, one size", category: "shirt", price: 5699, images: ["shirt4-1.jpg"]},

    // Лонгсливы
    {id: 41, name: "Лонгслив кружевной, size S", category: "longsleeve", price: 1999, images: ["longsleeve1-1.jpg"]},
    {id: 42, name: "Лонгслив с кружевом, size XS", category: "longsleeve", price: 2499, images: ["longsleeve2-1.jpg"]},
    {id: 43, name: "Лонгслив, one size", category: "longsleeve", price: 2799, images: ["longsleeve3-1.jpg"]},
    {id: 44, name: "Лонгслив, one size", category: "longsleeve", price: 3299, images: ["longsleeve4-1.jpg"]},

    // Платья
    {id: 45, name: "Платье, size M", category: "dress", price: 4599, images: ["dress1-1.jpg"]},
    {id: 46, name: "Платье-пиджак, size S", category: "dress", price: 3899, images: ["dress2-1.jpg"]},
    {id: 47, name: "Платье, size XS", category: "dress", price: 7899, images: ["dress3-1.jpg"]},
    {id: 48, name: "Платье-пиджак, size S", category: "dress", price: 4299, images: ["dress4-1.jpg"]}
];


let cart = JSON.parse(localStorage.getItem('cart')) || [];
let filteredProducts = [...products];

function showNotification(message, type = 'success') {
    let notification = document.getElementById('notification');
    
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.remove();
    });
}

function createModal(content, id) {
    closeAllModals();
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = id;
    modal.innerHTML = content;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    const closeBtn = modal.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });
    }
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    return modal;
}

function getCategoryName(category) {
    const categories = {
        'hoodie': 'Худи и свитшоты',
        'tshirt': 'Футболки',
        'jeans': 'Джинсы',
        'shoes': 'Обувь',
        'jacket': 'Верхняя одежда',
        'skirt': 'Юбки',
        'top': 'Топы',
        'suit': 'Костюмы',
        'bag': 'Сумки',
        'shirt': 'Рубашки',
        'longsleeve': 'Лонгсливы',
        'dress': 'Платья'
    };
    return categories[category] || category;
}

function createProductCard(product) {
    return `
        <div class="product-card" data-id="${product.id}" data-category="${product.category}">
            <div class="product-image">
                <img src="images/products/${product.images[0]}" alt="${product.name}">
            </div>
            
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                
                <div class="product-price">
                    ${product.price.toLocaleString()} ₽
                </div>
                
                <button class="btn-add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> В корзину
                </button>
            </div>
        </div>
    `;
}

function renderProducts() {
    const productsContainer = document.getElementById('productsContainer');
    const productCountElement = document.getElementById('productCount');
    
    if (!productsContainer) {
        console.error('Не найден элемент productsContainer');
        return;
    }
    
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <h3>Товары не найдены</h3>
                <p>Попробуйте изменить параметры фильтра</p>
            </div>
        `;
    } else {
        productsContainer.innerHTML = filteredProducts.map(createProductCard).join('');
    }
    
    if (productCountElement) {
        productCountElement.textContent = filteredProducts.length;
    }
}

function filterProducts() {
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const sortSelect = document.getElementById('sortSelect');
    
    if (!minPriceInput || !maxPriceInput) {
        console.error('Не найдены элементы фильтров');
        return;
    }
    
    const minPrice = parseInt(minPriceInput.value) || 0;
    const maxPrice = parseInt(maxPriceInput.value) || 999999;
    
    const selectedCategories = [];
    document.querySelectorAll('.filter-checkbox input:checked').forEach(checkbox => {
        selectedCategories.push(checkbox.value);
    });
    
    filteredProducts = products.filter(product => {
        const priceInRange = product.price >= minPrice && product.price <= maxPrice;
        const categoryMatch = selectedCategories.includes(product.category);
        return priceInRange && categoryMatch;
    });
   
    if (sortSelect) {
        const sortValue = sortSelect.value;
        filteredProducts.sort((a, b) => {
            switch (sortValue) {
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'name':
                    return a.name.localeCompare(b.name);
                default:
                    return a.id - b.id;
            }
        });
    }
    
    renderProducts();
}

// КОРЗИНА
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${product.name} добавлен в корзину!`);
}

function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }
}

function showCart() {
    if (cart.length === 0) {
        const content = `
            <div class="modal-content cart-modal">
                <span class="close-modal">&times;</span>
                <h3><i class="fas fa-shopping-cart"></i> Корзина покупок</h3>
                <div class="cart-items">
                    <p class="empty-cart">Ваша корзина пуста</p>
                </div>
            </div>
        `;
        createModal(content, 'cartModal');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const cartItemsHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <img src="images/products/${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    const content = `
        <div class="modal-content cart-modal">
            <span class="close-modal">&times;</span>
            <h3><i class="fas fa-shopping-cart"></i> Корзина покупок</h3>
            
            <div class="cart-items">
                ${cartItemsHTML}
            </div>
            
            <div class="cart-summary">
                <div class="summary-row">
                    <span>Товаров:</span>
                    <span id="cartItemsCount">${itemsCount}</span>
                </div>
                <div class="summary-row">
                    <span>Итого:</span>
                    <span class="cart-total">${total.toLocaleString()} ₽</span>
                </div>
                <button class="btn-checkout" id="checkoutBtn">Оформить заказ</button>
            </div>
        </div>
    `;
    
    const modal = createModal(content, 'cartModal');
    
    setTimeout(() => {
        const checkoutBtn = modal.querySelector('#checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', showCheckout);
        }
    }, 100);
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
            showCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showCart();
}

// ВХОД
function showLogin() {
    const content = `
        <div class="modal-content auth-modal">
            <span class="close-modal">&times;</span>
            <div class="auth-content">
                <h3><i class="fas fa-user"></i> Вход в аккаунт</h3>
                <form id="loginForm">
                    <div class="form-group">
                        <label for="loginPhone">Номер телефона</label>
                        <input type="tel" id="loginPhone" placeholder="+7 (___) ___-__-__" required>
                    </div>
                    <button type="button" class="btn-submit">Войти</button>
                </form>
            </div>
        </div>
    `;
    
    createModal(content, 'authModal');
}

// ОФОРМЛЕНИЕ ЗАКАЗА
function showCheckout() {
    if (cart.length === 0) {
        showNotification('Корзина пуста!', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const orderItemsHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} × ${item.quantity}</span>
            <span>${(item.price * item.quantity).toLocaleString()} ₽</span>
        </div>
    `).join('');
    
    const content = `
        <div class="modal-content checkout-modal">
            <span class="close-modal">&times;</span>
            <h3><i class="fas fa-shopping-bag"></i> Оформление заказа</h3>
            
            <form id="checkoutForm">
                <div class="form-group">
                    <label for="orderName">Имя и Фамилия *</label>
                    <input type="text" id="orderName" placeholder="Иван Иванов" required>
                </div>
                
                <div class="form-group">
                    <label for="orderPhone">Телефон *</label>
                    <input type="tel" id="orderPhone" placeholder="+7 (___) ___-__-__" required>
                </div>
                
                <div class="form-group">
                    <label for="orderAddress">Адрес доставки *</label>
                    <textarea id="orderAddress" placeholder="Город, улица, дом, квартира" rows="3" required></textarea>
                </div>
                
                <div class="order-summary">
                    <h4>Ваш заказ</h4>
                    ${orderItemsHTML}
                    <div class="summary-total">
                        <span>Итого к оплате:</span>
                        <span class="order-total">${total.toLocaleString()} ₽</span>
                    </div>
                </div>
                
                <button type="submit" class="btn-checkout">Подтвердить заказ</button>
            </form>
        </div>
    `;
    
    const modal = createModal(content, 'checkoutModal');
    
    setTimeout(() => {
        const checkoutForm = modal.querySelector('#checkoutForm');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const name = modal.querySelector('#orderName').value;
                const phone = modal.querySelector('#orderPhone').value;
                const address = modal.querySelector('#orderAddress').value;
                
                if (name && phone && address) {
                    cart = [];
                    updateCart();
                    modal.remove();
                    showNotification(`Заказ оформлен! Спасибо, ${name}.`);
                } else {
                    showNotification('Заполните все поля', 'error');
                }
            });
        }
    }, 100);
}

// ИНИЦИАЛИЗАЦИЯ
document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена');
    
    // Отображаем товары
    filterProducts();
    
    // Обновляем корзину
    updateCart();
    
    // Обработчики для фильтров
    const applyFilterBtn = document.getElementById('applyFilter');
    const resetFilterBtn = document.getElementById('resetFilter');
    const sortSelect = document.getElementById('sortSelect');
    const cartBtn = document.getElementById('cartBtn');
    const loginBtn = document.getElementById('loginBtn');
    
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', filterProducts);
    }
    
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', () => {
            document.getElementById('minPrice').value = 0;
            document.getElementById('maxPrice').value = 30000;
            document.querySelectorAll('.filter-checkbox input').forEach(checkbox => {
                checkbox.checked = true;
            });
            filterProducts();
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', filterProducts);
    }
    
    if (cartBtn) {
        cartBtn.addEventListener('click', showCart);
    }
    
    if (loginBtn) {
        loginBtn.addEventListener('click', showLogin);
    }
});


window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.closeAllModals = closeAllModals;
window.showCart = showCart;