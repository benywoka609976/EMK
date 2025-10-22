// Product data and main functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initMusicPlayer();
    initThemeSwitcher();
    initMobileMenu();
    loadFeaturedProducts();
    updateCartCount();
    updateWishlistCount();
    
    // Initialize product interactions if on product page
    if (document.querySelector('.product-grid')) {
        initProductInteractions();
    }
});

// Music Player Functionality
function initMusicPlayer() {
    const audioPlayer = document.getElementById('audio-player');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const currentSongElement = document.getElementById('current-song');
    
    // Song list - replace with your actual song files
    const songs = [
        { title: "Song 1", src: "music/song1.mp3" },
        { title: "Song 2", src: "music/song2.mp3" },
        { title: "Song 3", src: "music/song3.mp3" },
        { title: "Song 4", src: "music/song4.mp3" },
        { title: "Song 5", src: "music/song5.mp3" },
        { title: "Song 6", src: "music/song6.mp3" },
        { title: "Song 7", src: "music/song7.mp3" },
        { title: "Song 8", src: "music/song8.mp3" },
        { title: "Song 9", src: "music/song9.mp3" },
        { title: "Song 10", src: "music/song10.mp3" },
        { title: "Song 11", src: "music/song11.mp3" },
        { title: "Song 12", src: "music/song12.mp3" },
        { title: "Song 13", src: "music/song13.mp3" },
        { title: "Song 14", src: "music/song14.mp3" },
        { title: "Song 15", src: "music/song15.mp3" },
        { title: "Song 16", src: "music/song16.mp3" },
        { title: "Song 17", src: "music/song17.mp3" },
        { title: "Song 18", src: "music/song18.mp3" },
        { title: "Song 19", src: "music/song19.mp3" },
        { title: "Song 20", src: "music/song20.mp3" }
    ];
    
    let currentSongIndex = 0;
    let isPlaying = false;
    
    // Load the first song
    loadSong(currentSongIndex);
    
    // Play/Pause functionality
    playPauseBtn.addEventListener('click', function() {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    });
    
    // Previous song
    prevBtn.addEventListener('click', function() {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            currentSongIndex = songs.length - 1;
        }
        loadSong(currentSongIndex);
        playSong();
    });
    
    // Next song
    nextBtn.addEventListener('click', function() {
        currentSongIndex++;
        if (currentSongIndex >= songs.length) {
            currentSongIndex = 0;
        }
        loadSong(currentSongIndex);
        playSong();
    });
    
    // Volume control
    volumeSlider.addEventListener('input', function() {
        audioPlayer.volume = this.value / 100;
    });
    
    // Auto play next song when current ends
    audioPlayer.addEventListener('ended', function() {
        currentSongIndex++;
        if (currentSongIndex >= songs.length) {
            currentSongIndex = 0;
        }
        loadSong(currentSongIndex);
        playSong();
    });
    
    function loadSong(index) {
        audioPlayer.src = songs[index].src;
        currentSongElement.textContent = `Now Playing: ${songs[index].title}`;
    }
    
    function playSong() {
        audioPlayer.play();
        isPlaying = true;
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    }
    
    function pauseSong() {
        audioPlayer.pause();
        isPlaying = false;
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
}

// Theme Switcher
function initThemeSwitcher() {
    const themeButtons = document.querySelectorAll('.theme-btn');
    const savedTheme = localStorage.getItem('theme') || 'default';
    
    // Apply saved theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    themeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
        });
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('show');
        });
    }
}

// Load Featured Products
function loadFeaturedProducts() {
    const productGrid = document.querySelector('.product-grid');
    
    if (!productGrid) return;
    
    // Get featured products from products data
    const featuredProducts = window.productsData.filter(product => product.featured);
    
    // Clear existing content
    productGrid.innerHTML = '';
    
    // Add featured products to the grid
    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Create Product Card HTML
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', product.id);
    
    let sizeSelectorHTML = '';
    if (product.sizes && product.sizes.length > 0) {
        sizeSelectorHTML = `
            <div class="size-selector">
                <label for="size-${product.id}">Size:</label>
                <select id="size-${product.id}" class="size-select">
                    ${product.sizes.map(size => `<option value="${size.size}" data-price="${size.price}">${size.size}</option>`).join('')}
                </select>
            </div>
        `;
    }
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">KSh ${product.sizes && product.sizes.length > 0 ? product.sizes[0].price : product.price}</p>
            ${sizeSelectorHTML}
            <div class="product-description">
                <p>${product.description}</p>
            </div>
            <div class="product-actions">
                <button class="like-btn">🤍</button>
                <button class="add-to-cart">Add to Cart</button>
            </div>
        </div>
    `;
    
    return card;
}

// Initialize Product Interactions
function initProductInteractions() {
    // Like button functionality
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('like-btn')) {
            toggleWishlist(e.target);
        }
        
        if (e.target.classList.contains('add-to-cart')) {
            addToCart(e.target);
        }
    });
    
    // Size selector functionality for products with sizes
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('size-select')) {
            updateProductPrice(e.target);
        }
    });
}

// Toggle Wishlist
function toggleWishlist(button) {
    const productCard = button.closest('.product-card');
    const productId = productCard.getAttribute('data-id');
    
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    const productIndex = wishlist.findIndex(item => item.id === productId);
    
    if (productIndex === -1) {
        // Add to wishlist
        const product = getProductById(productId);
        if (product) {
            wishlist.push({
                id: productId,
                name: product.name,
                price: getCurrentProductPrice(productCard),
                image: product.image
            });
            button.classList.add('liked');
            button.textContent = '❤️';
        }
    } else {
        // Remove from wishlist
        wishlist.splice(productIndex, 1);
        button.classList.remove('liked');
        button.textContent = '🤍';
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

// Add to Cart
function addToCart(button) {
    const productCard = button.closest('.product-card');
    const productId = productCard.getAttribute('data-id');
    
    const product = getProductById(productId);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already in cart
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && 
        item.selectedSize === getSelectedSize(productCard)
    );
    
    if (existingItemIndex !== -1) {
        // Increment quantity
        cart[existingItemIndex].quantity += 1;
    } else {
        // Add new item
        cart.push({
            id: productId,
            name: product.name,
            price: getCurrentProductPrice(productCard),
            image: product.image,
            selectedSize: getSelectedSize(productCard),
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show confirmation
    showNotification('Product added to cart!');
}

// Get Product by ID
function getProductById(id) {
    return window.productsData.find(product => product.id === id);
}

// Get Current Product Price
function getCurrentProductPrice(productCard) {
    const sizeSelect = productCard.querySelector('.size-select');
    if (sizeSelect) {
        const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
        return selectedOption.getAttribute('data-price');
    }
    
    const priceElement = productCard.querySelector('.product-price');
    return priceElement.textContent.replace('KSh ', '');
}

// Get Selected Size
function getSelectedSize(productCard) {
    const sizeSelect = productCard.querySelector('.size-select');
    return sizeSelect ? sizeSelect.value : null;
}

// Update Product Price when size changes
function updateProductPrice(selectElement) {
    const selectedOption = selectElement.options[selectElement.selectedIndex];
    const newPrice = selectedOption.getAttribute('data-price');
    
    const productCard = selectElement.closest('.product-card');
    const priceElement = productCard.querySelector('.product-price');
    priceElement.textContent = `KSh ${newPrice}`;
}

// Update Cart Count
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Update Wishlist Count
function updateWishlistCount() {
    const wishlistCountElements = document.querySelectorAll('.wishlist-count');
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    wishlistCountElements.forEach(element => {
        element.textContent = wishlist.length;
    });
}

// Show Notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        box-shadow: var(--shadow);
        z-index: 10000;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Initialize on page load
window.addEventListener('load', function() {
    // Check for existing wishlist items and update button states
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    document.querySelectorAll('.product-card').forEach(card => {
        const productId = card.getAttribute('data-id');
        const likeBtn = card.querySelector('.like-btn');
        
        if (wishlist.find(item => item.id === productId)) {
            likeBtn.classList.add('liked');
            likeBtn.textContent = '❤️';
        }
    });
});