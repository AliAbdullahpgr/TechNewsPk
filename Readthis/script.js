/* ========================================
   NewsTech Style - JavaScript
   ======================================== */

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNavigation = document.querySelector('.main-navigation');
    
    if (mobileMenuToggle && mainNavigation) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNavigation.classList.toggle('active');
            this.classList.toggle('active');
            
            // Animate hamburger icon
            const lines = this.querySelectorAll('.hamburger-line');
            lines.forEach((line, index) => {
                if (this.classList.contains('active')) {
                    if (index === 0) line.style.transform = 'rotate(45deg) translateY(10px)';
                    if (index === 1) line.style.opacity = '0';
                    if (index === 2) line.style.transform = 'rotate(-45deg) translateY(-10px)';
                } else {
                    line.style.transform = '';
                    line.style.opacity = '';
                }
            });
        });
    }
    
    // Search Toggle Functionality
    const searchToggle = document.querySelector('.search-toggle');
    
    if (searchToggle) {
        searchToggle.addEventListener('click', function() {
            // Create search overlay if it doesn't exist
            let searchOverlay = document.querySelector('.search-overlay');
            
            if (!searchOverlay) {
                searchOverlay = document.createElement('div');
                searchOverlay.className = 'search-overlay';
                searchOverlay.innerHTML = `
                    <div class="search-container">
                        <button class="search-close" aria-label="Close search">&times;</button>
                        <form class="search-form" role="search">
                            <input type="search" class="search-input" placeholder="Search articles..." aria-label="Search">
                            <button type="submit" class="search-submit">Search</button>
                        </form>
                    </div>
                `;
                document.body.appendChild(searchOverlay);
                
                // Add styles for search overlay
                const style = document.createElement('style');
                style.textContent = `
                    .search-overlay {
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background-color: rgba(0, 0, 0, 0.95);
                        z-index: 9999;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        opacity: 0;
                        visibility: hidden;
                        transition: all 0.3s ease;
                    }
                    
                    .search-overlay.active {
                        opacity: 1;
                        visibility: visible;
                    }
                    
                    .search-container {
                        max-width: 600px;
                        width: 90%;
                        position: relative;
                    }
                    
                    .search-close {
                        position: absolute;
                        top: -40px;
                        right: 0;
                        background: none;
                        border: none;
                        color: white;
                        font-size: 2rem;
                        cursor: pointer;
                        padding: 0;
                        width: 40px;
                        height: 40px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    
                    .search-form {
                        display: flex;
                        gap: 1rem;
                    }
                    
                    .search-input {
                        flex: 1;
                        padding: 1rem 1.5rem;
                        font-size: 1.125rem;
                        border: none;
                        border-radius: 6px;
                        font-family: var(--font-body);
                    }
                    
                    .search-submit {
                        padding: 1rem 2rem;
                        background-color: #007ee5;
                        color: white;
                        border: none;
                        border-radius: 6px;
                        font-family: var(--font-heading);
                        font-weight: 600;
                        cursor: pointer;
                        transition: background-color 0.3s ease;
                    }
                    
                    .search-submit:hover {
                        background-color: #1769ff;
                    }
                `;
                document.head.appendChild(style);
                
                // Close button functionality
                const closeBtn = searchOverlay.querySelector('.search-close');
                closeBtn.addEventListener('click', function() {
                    searchOverlay.classList.remove('active');
                });
                
                // Close on overlay click
                searchOverlay.addEventListener('click', function(e) {
                    if (e.target === searchOverlay) {
                        searchOverlay.classList.remove('active');
                    }
                });
                
                // Close on ESC key
                document.addEventListener('keydown', function(e) {
                    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
                        searchOverlay.classList.remove('active');
                    }
                });
            }
            
            searchOverlay.classList.add('active');
            setTimeout(() => {
                searchOverlay.querySelector('.search-input').focus();
            }, 300);
        });
    }
    
    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Lazy Loading Images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Social Share Functionality
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const url = window.location.href;
            const title = document.title;
            let shareUrl = '';
            
            if (this.classList.contains('share-facebook')) {
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            } else if (this.classList.contains('share-twitter')) {
                shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
            } else if (this.classList.contains('share-pinterest')) {
                const img = document.querySelector('.article-image');
                const imgUrl = img ? img.src : '';
                shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(imgUrl)}&description=${encodeURIComponent(title)}`;
            }
            
            if (shareUrl) {
                window.open(shareUrl, 'share', 'width=600,height=400');
            }
        });
    });
    
    // Sticky Header on Scroll
    let lastScroll = 0;
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scroll Down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scroll Up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        
        lastScroll = currentScroll;
    });
    
    // Add scroll styles
    const scrollStyle = document.createElement('style');
    scrollStyle.textContent = `
        .site-header.scroll-down {
            transform: translateY(-100%);
        }
        
        .site-header.scroll-up {
            transform: translateY(0);
        }
        
        .site-header {
            transition: transform 0.3s ease;
        }
    `;
    document.head.appendChild(scrollStyle);
    
    // Reading Progress Bar
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="reading-progress-bar"></div>';
    document.body.appendChild(progressBar);
    
    const progressBarStyle = document.createElement('style');
    progressBarStyle.textContent = `
        .reading-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background-color: rgba(0, 0, 0, 0.1);
            z-index: 9999;
        }
        
        .reading-progress-bar {
            height: 100%;
            background-color: #007ee5;
            width: 0%;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(progressBarStyle);
    
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.querySelector('.reading-progress-bar').style.width = scrolled + '%';
    });
    
});

// Console message
console.log('%cNewsTech Style UI', 'color: #007ee5; font-size: 24px; font-weight: bold;');
console.log('%cUI Components loaded successfully', 'color: #5cb85c; font-size: 14px;');
