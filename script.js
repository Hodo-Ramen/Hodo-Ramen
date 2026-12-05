var menuItems = [
    { item_id: 1, name: 'Tonkotsu (Bone Marrow)', category: 'ramen', price: 188, img: 'assets/25c86.png', badge: 'BEST SELLER', desc: 'Rich slow-simmered pork bone marrow broth, chashu, ajitama egg, narutomaki, and scallions.' },
    { item_id: 2, name: 'Miso Ramen', category: 'ramen', price: 178, img: 'assets/miso-ramen.png', badge: '', desc: 'Savory red and white miso broth topped with sliced pork, sweet corn, and soft egg.' },
    { item_id: 3, name: 'Tantanmen Ramen', category: 'ramen', price: 188, img: 'assets/tantanmen-ramen.png', badge: 'SPICY', desc: 'Creamy sesame and chili broth with spiced minced pork, bok choy, and chili oil.' },
    { item_id: 4, name: 'Torigara Ramen', category: 'ramen', price: 158, img: 'assets/torigara-ramen.png', badge: '', desc: 'Light, clear chicken bone broth with tender chicken slices, nori, and scallions.' },
    { item_id: 5, name: 'Karaage', category: 'rice', price: 168, img: 'assets/2d52e.png', badge: 'BEST SELLER', desc: 'Crispy Japanese ginger-soy fried chicken served over steamed Japanese rice.' },
    { item_id: 6, name: 'Tonkatsu', category: 'rice', price: 138, img: 'assets/612d3.png', badge: 'BEST SELLER', desc: 'Golden panko-breaded pork cutlet over steamed rice with house tonkatsu sauce.' },
    { item_id: 7, name: 'Beef Gyudon', category: 'rice', price: 168, img: 'assets/beefGyudon.jpg', badge: '', desc: 'Thinly sliced beef and sweet onions simmered in dashi soy over warm rice.' },
    { item_id: 8, name: 'Pork Katsudon', category: 'rice', price: 158, img: 'assets/porkKatsudon.jpg', badge: '', desc: 'Crispy pork cutlet simmered with egg, onions, and sweet soy dashi over rice.' },
    { item_id: 9, name: 'Chicken Teriyaki', category: 'rice', price: 158, img: 'assets/chickenTeriyaki.jpg', badge: '', desc: 'Pan-seared glazed teriyaki chicken thighs served with steamed rice and greens.' },
    { item_id: 10, name: 'Beef Misono', category: 'rice', price: 178, img: 'assets/beefMisono.jpg', badge: '', desc: 'Teppanyaki-style tender beef strips sautéed with bean sprouts and garlic butter.' },
    { item_id: 11, name: 'Chahan (Japanese Fried Rice)', category: 'rice', price: 118, img: 'assets/chahan.jpg', badge: '', desc: 'Wok-tossed Japanese fried rice with diced chashu, egg, and scallions.' },
    { item_id: 12, name: 'Pork Omurice', category: 'rice', price: 148, img: 'assets/porkOmurice.png', badge: '', desc: 'Savory fried rice wrapped in a soft omelette with pork katsu and demi-glace.' },
    { item_id: 13, name: 'Katsu Curry', category: 'curry', price: 178, img: 'assets/katsu curry.jpg', badge: '', desc: 'Crispy pork tonkatsu served alongside rich Japanese curry and steamed rice.' },
    { item_id: 14, name: 'Beef Curry', category: 'curry', price: 188, img: 'assets/beef curry.jpg', badge: '', desc: 'Slow-cooked tender beef chunks in aromatic Japanese curry sauce over rice.' },
    { item_id: 15, name: 'Curry Omurice', category: 'curry', price: 168, img: 'assets/curry omu rice.jpg', badge: '', desc: 'Fluffy omelette over Japanese rice ladled with savory house curry.' },
    { item_id: 16, name: 'Gyoza (6 pcs)', category: 'snacks', price: 98, img: 'assets/gyoza.jpg', badge: '', desc: 'Pan-seared pork and cabbage dumplings served with soy-vinegar dipping sauce.' },
    { item_id: 17, name: 'Okonomiyaki', category: 'snacks', price: 128, img: 'assets/okonomiyaki.jpg', badge: '', desc: 'Savory Japanese cabbage pancake topped with okonomi sauce, mayo, and bonito.' },
    { item_id: 18, name: 'Yakisoba', category: 'snacks', price: 118, img: 'assets/yakisoba.jpg', badge: '', desc: 'Stir-fried Japanese wheat noodles with pork, cabbage, carrots, and savory sauce.' },
    { item_id: 19, name: 'Cabbage Salad', category: 'snacks', price: 58, img: 'assets/Cabbage salad.jpg', badge: '', desc: 'Crisp shredded cabbage dressed with roasted sesame dressing.' },
    { item_id: 20, name: 'Steamed Japanese Rice', category: 'extras', price: 35, img: 'assets/Rice.jpg', badge: '', desc: 'Bowl of warm, sticky Japanese short-grain rice.' },
    { item_id: 21, name: 'Hard Boiled Egg (Whole)', category: 'extras', price: 25, img: 'assets/Hard Boiled Egg (Whole).jpg', badge: '', desc: 'Whole seasoned ramen egg.' },
    { item_id: 22, name: 'Hard Boiled Egg (Half)', category: 'extras', price: 15, img: 'assets/Hard Boiled Egg (Half).jpg', badge: '', desc: 'Half seasoned ramen egg.' },
    { item_id: 23, name: 'Japanese Mayo', category: 'extras', price: 20, img: 'assets/Japanese mayo.jpg', badge: '', desc: 'Side serving of creamy Kewpie-style Japanese mayonnaise.' },
    { item_id: 24, name: 'Tonkatsu Sauce', category: 'extras', price: 20, img: 'assets/Tonkatsu sauce.jpg', badge: '', desc: 'Extra serving of tangy-sweet Japanese fruit and vegetable katsu sauce.' },
    { item_id: 25, name: 'Extra Noodles', category: 'extras', price: 45, img: 'assets/torigara-ramen.png', badge: '', desc: 'Additional portion of fresh ramen noodles.' },
    { item_id: 26, name: 'Extra Chashu Pork', category: 'extras', price: 65, img: 'assets/25c86.png', badge: '', desc: 'Three slices of braised chashu pork belly.' }
];

var categoryTitles = {
    ramen: 'RAMEN BOWLS',
    rice: 'RICE MEALS (DONBURI)',
    curry: 'JAPANESE CURRY',
    snacks: 'SNACKS & NOODLES',
    extras: 'EXTRAS & ADD-ONS'
};

var currentModalItem = null;
var modalQty = 1;
var selectedPayment = 'GCash';

function togglePassword(inputId, btn) {
    var input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = 'Hide';
    } else {
        input.type = 'password';
        btn.textContent = 'Show';
    }
}

function showRegister(e) {
    if (e) e.preventDefault();
    document.getElementById('loginCard').style.display = 'none';
    document.getElementById('registerCard').style.display = 'block';
}

function showLogin(e) {
    if (e) e.preventDefault();
    document.getElementById('registerCard').style.display = 'none';
    document.getElementById('loginCard').style.display = 'block';
}

function getCart() {
    return JSON.parse(localStorage.getItem('hodoCart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('hodoCart', JSON.stringify(cart));
}

function updateHeaderAccount() {
    var session = JSON.parse(localStorage.getItem('hodoUser'));
    var navBtns = document.querySelectorAll('.account-button');
    if (session && session.user) {
        for (var i = 0; i < navBtns.length; i++) {
            navBtns[i].textContent = session.user.full_name + ' ↗';
            navBtns[i].setAttribute('href', 'account.html');
        }
    }
}

function renderFullMenu(filterCat) {
    var container = document.getElementById('full-menu-container');
    if (!container) return;

    container.innerHTML = '';
    var categories = ['ramen', 'rice', 'curry', 'snacks', 'extras'];

    for (var c = 0; c < categories.length; c++) {
        var cat = categories[c];
        if (filterCat && filterCat !== 'all' && filterCat !== cat) continue;

        var itemsInCat = menuItems.filter(function (item) {
            return item.category === cat;
        });

        var block = document.createElement('div');
        block.className = 'menu-section-block';
        block.innerHTML =
            '<div class="menu-section-header">' +
                '<h2>' + categoryTitles[cat] + '</h2>' +
                '<span>' + itemsInCat.length + ' ITEMS</span>' +
            '</div>';

        var grid = document.createElement('div');
        grid.className = 'dish-grid';

        for (var i = 0; i < itemsInCat.length; i++) {
            var item = itemsInCat[i];
            var card = document.createElement('div');
            card.className = 'dish-card';
            card.innerHTML =
                (item.badge ? '<span class="dish-badge">' + item.badge + '</span>' : '') +
                '<img src="' + item.img + '" alt="' + item.name + '">' +
                '<div>' +
                    '<strong>' + item.name + '</strong>' +
                    '<b>₱' + item.price + '</b>' +
                    '<small>' + item.desc + '</small>' +
                    '<span>Customize & add ↗</span>' +
                '</div>';

            (function (chosen) {
                card.addEventListener('click', function () {
                    openModal(chosen);
                });
            })(item);

            grid.appendChild(card);
        }

        block.appendChild(grid);
        container.appendChild(block);
    }
}

function openModal(item) {
    var overlay = document.getElementById('item-modal');
    if (!overlay) return;

    currentModalItem = item;
    modalQty = 1;

    document.getElementById('modal-img').src = item.img;
    document.getElementById('modal-title').textContent = item.name;
    document.getElementById('modal-price').textContent = '₱' + item.price;
    document.getElementById('modal-desc').textContent = item.desc;

    var wholeEgg = document.getElementById('whole-egg');
    var halfEgg = document.getElementById('half-egg');
    if (wholeEgg) wholeEgg.checked = false;
    if (halfEgg) halfEgg.checked = false;

    updateModalTotal();
    overlay.style.display = 'flex';
}

function closeModal() {
    var overlay = document.getElementById('item-modal');
    if (overlay) overlay.style.display = 'none';
    currentModalItem = null;
}

function updateModalTotal() {
    if (!currentModalItem) return;
    var extraCost = 0;
    var wholeEgg = document.getElementById('whole-egg');
    var halfEgg = document.getElementById('half-egg');
    if (wholeEgg && wholeEgg.checked) extraCost += 15;
    if (halfEgg && halfEgg.checked) extraCost += 8;

    var unitPrice = currentModalItem.price + extraCost;
    var total = unitPrice * modalQty;

    var qtyEl = document.querySelector('#item-modal [data-bind="quantity"]');
    var btnEl = document.getElementById('add-to-cart-btn');
    if (qtyEl) qtyEl.textContent = modalQty;
    if (btnEl) btnEl.textContent = 'Add to cart · ₱' + total;
}

function setupMenuPage() {
    var container = document.getElementById('full-menu-container');
    if (!container) return;

    renderFullMenu('all');

    var filterBtns = document.querySelectorAll('[data-filter-grid]');
    for (var i = 0; i < filterBtns.length; i++) {
        filterBtns[i].addEventListener('click', function () {
            for (var j = 0; j < filterBtns.length; j++) {
                filterBtns[j].classList.remove('active');
            }
            this.classList.add('active');
            renderFullMenu(this.getAttribute('data-filter-grid'));
        });
    }

    var closeBtn = document.getElementById('close-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    var overlay = document.getElementById('item-modal');
    if (overlay) {
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) closeModal();
        });
    }

    var decBtn = document.querySelector('#item-modal [data-action="decrease"]');
    var incBtn = document.querySelector('#item-modal [data-action="increase"]');
    if (decBtn) {
        decBtn.addEventListener('click', function () {
            if (modalQty > 1) {
                modalQty--;
                updateModalTotal();
            }
        });
    }
    if (incBtn) {
        incBtn.addEventListener('click', function () {
            modalQty++;
            updateModalTotal();
        });
    }

    var wholeEgg = document.getElementById('whole-egg');
    var halfEgg = document.getElementById('half-egg');
    if (wholeEgg) wholeEgg.addEventListener('change', updateModalTotal);
    if (halfEgg) halfEgg.addEventListener('change', updateModalTotal);

    var addBtn = document.getElementById('add-to-cart-btn');
    if (addBtn) {
        addBtn.addEventListener('click', function () {
            if (!currentModalItem) return;
            var extraCost = 0;
            var notes = [];
            if (wholeEgg && wholeEgg.checked) {
                extraCost += 15;
                notes.push('Whole egg');
            }
            if (halfEgg && halfEgg.checked) {
                extraCost += 8;
                notes.push('Half egg');
            }

            var unitPrice = currentModalItem.price + extraCost;
            var cart = getCart();
            cart.push({
                item_id: currentModalItem.item_id,
                name: currentModalItem.name + (notes.length ? ' (+ ' + notes.join(', ') + ')' : ''),
                cat: currentModalItem.category,
                price: unitPrice,
                quantity: modalQty,
                subtotal: unitPrice * modalQty
            });
            saveCart(cart);
            closeModal();
            alert('Added to cart!');
        });
    }
}

function renderDeliveryCart() {
    var box = document.getElementById('checkout-cart-items');
    if (!box) return;

    var cart = getCart();
    box.innerHTML = '';
    var foodTotal = 0;

    if (cart.length === 0) {
        box.innerHTML = '<p class="muted">No items in cart yet. Add dishes from the menu first.</p>';
    } else {
        for (var i = 0; i < cart.length; i++) {
            var item = cart[i];
            foodTotal += item.subtotal;
            var row = document.createElement('p');
            row.innerHTML =
                '<span>' + item.quantity + ' × ' + item.name + '</span>' +
                '<b>₱' + item.subtotal + ' <a href="#" data-remove="' + i + '" style="color: #cd1420; margin-left: 6px;">✕</a></b>';
            box.appendChild(row);
        }

        var removeLinks = box.querySelectorAll('[data-remove]');
        for (var r = 0; r < removeLinks.length; r++) {
            removeLinks[r].addEventListener('click', function (e) {
                e.preventDefault();
                var idx = parseInt(this.getAttribute('data-remove'), 10);
                var updated = getCart();
                updated.splice(idx, 1);
                saveCart(updated);
                renderDeliveryCart();
            });
        }
    }

    var deliveryFee = cart.length > 0 ? 60 : 0;
    var orderTotal = foodTotal + deliveryFee;

    var foodEl = document.querySelector('[data-bind="food-total"]');
    var totalEl = document.querySelector('[data-bind="order-total"]');
    if (foodEl) foodEl.textContent = '₱' + foodTotal;
    if (totalEl) totalEl.textContent = '₱' + orderTotal;
}

function setupDeliveryPage() {
    var form = document.getElementById('delivery-form');
    if (!form) return;

    renderDeliveryCart();

    var session = JSON.parse(localStorage.getItem('hodoUser'));
    if (session && session.user) {
        if (form.full_name) form.full_name.value = session.user.full_name || '';
        if (form.email) form.email.value = session.user.email || '';
        if (form.phone_number && session.user.contact_no) form.phone_number.value = session.user.contact_no;
    }

    var payBtns = document.querySelectorAll('[data-payment]');
    for (var i = 0; i < payBtns.length; i++) {
        payBtns[i].addEventListener('click', function () {
            for (var j = 0; j < payBtns.length; j++) {
                payBtns[j].classList.remove('selected');
            }
            this.classList.add('selected');
            selectedPayment = this.getAttribute('data-payment');
            var payBind = document.querySelector('[data-bind="payment"]');
            if (payBind) payBind.textContent = selectedPayment;
        });
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var cart = getCart();
        if (cart.length === 0) {
            alert('Your cart is empty! Please add items from the menu first.');
            return;
        }

        var currentSession = JSON.parse(localStorage.getItem('hodoUser'));
        var customerId = (currentSession && currentSession.user && currentSession.user.customer_id)
            ? currentSession.user.customer_id
            : 1;

        var foodTotal = 0;
        var totalQty = 0;
        for (var k = 0; k < cart.length; k++) {
            foodTotal += cart[k].subtotal;
            totalQty += cart[k].quantity;
        }
        var grandTotal = foodTotal + 60;

        fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                customer_id: customerId,
                order_type: 'Delivery',
                items: cart,
                total_amount: grandTotal
            })
        })
        .then(function (res) { return res.json(); })
        .then(function (data) {
            if (data.error) {
                alert(data.error);
                return;
            }
            localStorage.setItem('lastOrderSummary', JSON.stringify({
                order_id: data.order_id,
                title: cart[0].name + (cart.length > 1 ? ' + ' + (cart.length - 1) + ' more' : ''),
                quantity: totalQty,
                foodTotal: foodTotal,
                orderTotal: grandTotal,
                payment: selectedPayment
            }));
            localStorage.removeItem('hodoCart');
            window.location.href = 'confirmation.html';
        })
        .catch(function () {
            alert('Could not connect to server. Make sure node server.js is running.');
        });
    });
}

function setupConfirmationPage() {
    var page = document.querySelector('[data-page="confirmation"]');
    if (!page) return;

    var summary = JSON.parse(localStorage.getItem('lastOrderSummary'));
    if (!summary) return;

    var h3 = page.querySelector('h3');
    if (h3) h3.textContent = 'Order #' + summary.order_id + ' · ' + summary.title;

    var qtyEl = page.querySelector('[data-bind="quantity"]');
    var foodEl = page.querySelector('[data-bind="food-total"]');
    var totalEl = page.querySelector('[data-bind="order-total"]');
    var payEl = page.querySelector('[data-bind="payment"]');

    if (qtyEl) qtyEl.textContent = summary.quantity;
    if (foodEl) foodEl.textContent = '₱' + summary.foodTotal;
    if (totalEl) totalEl.textContent = '₱' + summary.orderTotal;
    if (payEl) payEl.textContent = summary.payment;
}

function setupAccountPage() {
    var page = document.querySelector('[data-page="account"]');
    if (!page) return;

    var signOutBtn = document.querySelector('[data-action="sign-out"]');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function () {
            localStorage.removeItem('hodoUser');
        });
    }

    var session = JSON.parse(localStorage.getItem('hodoUser'));
    if (!session || !session.user) return;

    var h1 = page.querySelector('h1');
    if (h1) h1.textContent = 'GOOD TO SEE YOU, ' + session.user.full_name.toUpperCase() + '!';

    var detailsCols = page.querySelectorAll('.details-grid > div p:last-child');
    if (detailsCols.length > 0) {
        detailsCols[0].innerHTML =
            session.user.full_name + ' · ' + (session.role === 'admin' ? 'Admin account' : 'Customer account') + '<br>' +
            session.user.email + '<br>' +
            (session.user.contact_no || 'Sampaloc Branch');
    }
}

function setupAuthForms() {
    var loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var emailInput = document.getElementById('loginEmail');
            var passwordInput = document.getElementById('loginPassword');

            emailInput.classList.remove('input-error');
            passwordInput.classList.remove('input-error');

            fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: emailInput.value.trim(),
                    password: passwordInput.value
                })
            })
            .then(function (res) {
                return res.json().then(function (data) {
                    return { ok: res.ok, data: data };
                });
            })
            .then(function (result) {
                if (!result.ok) {
                    emailInput.classList.add('input-error');
                    passwordInput.classList.add('input-error');
                    alert(result.data.error || 'Invalid email or password.');
                    return;
                }
                localStorage.setItem('hodoUser', JSON.stringify(result.data));
                window.location.href = 'account.html';
            })
            .catch(function () {
                alert('Cannot connect to server. Make sure node server.js is running.');
            });
        });
    }

    var registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var nameInput = document.getElementById('regName');
            var contactInput = document.getElementById('regContact');
            var emailInput = document.getElementById('regEmail');
            var passwordInput = document.getElementById('regPassword');

            var nameRegex = /^[a-zA-Z]+( [a-zA-Z]+)*$/;
            var phoneRegex = /^09\d{9}$/;

            nameInput.classList.remove('input-error');
            contactInput.classList.remove('input-error');
            emailInput.classList.remove('input-error');
            passwordInput.classList.remove('input-error');

            if (!nameRegex.test(nameInput.value.trim())) {
                nameInput.classList.add('input-error');
                alert('Please enter a valid full name using letters and single spaces.');
                return;
            }

            if (!phoneRegex.test(contactInput.value.trim())) {
                contactInput.classList.add('input-error');
                alert('Mobile number must be 11 digits starting with 09.');
                return;
            }

            fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    full_name: nameInput.value.trim(),
                    contact_no: contactInput.value.trim(),
                    email: emailInput.value.trim(),
                    password: passwordInput.value
                })
            })
            .then(function (res) {
                return res.json().then(function (data) {
                    return { ok: res.ok, data: data };
                });
            })
            .then(function (result) {
                if (!result.ok) {
                    alert(result.data.error || 'Registration failed.');
                    return;
                }
                localStorage.setItem('hodoUser', JSON.stringify(result.data));
                window.location.href = 'account.html';
            })
            .catch(function () {
                alert('Cannot connect to server. Make sure node server.js is running.');
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', function () {
    updateHeaderAccount();
    setupMenuPage();
    setupDeliveryPage();
    setupConfirmationPage();
    setupAccountPage();
    setupAuthForms();
});