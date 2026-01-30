# NewsTech.pk UI Specification & Code

## 1. Introduction

This document provides a comprehensive analysis and complete frontend code for recreating the user interface (UI) of [NewsTech.pk](https://newstech.pk). It includes a detailed breakdown of the design system, layout, and UI components, along with ready-to-use HTML, CSS, and JavaScript code.

## 2. Design System

The design system is modern, clean, and optimized for a content-rich platform. It ensures a consistent and intuitive user experience.

### 2.1. Color Palette

The color scheme is professional and minimal, using a neutral base with vibrant accents for categorization and interactive elements.

| Color       | Hex/RGBA          | Usage                                        |
|-------------|-------------------|----------------------------------------------|
| Dark Gray   | `#32373c`         | Primary text, headings, and UI elements      |
| White       | `#ffffff`         | Backgrounds, text on dark backgrounds        |
| Light Gray  | `#ccc`, `#ddd`    | Borders, dividers, and subtle backgrounds    |
| Accent Blue | `#007ee5`, `#1769ff` | Links and interactive elements               |
| Accent Red  | `#e94826`         | Special categories or alerts                 |
| Accent Green| `#5cb85c`         | Health categories or success states          |

### 2.2. Typography

The typography relies on the "Inter Tight" and "Inter" font families from Google Fonts to create a clear and readable hierarchy.

| Font Family   | Weights Used      | Usage                                       |
|---------------|-------------------|---------------------------------------------|
| Inter Tight   | 800, 700, 500, 400| Headings and prominent text elements        |
| Inter         | 400, 500, 700     | Body text, metadata, and general content    |

**Font Sizes:**

- **Headings (h1-h3):** `22px` to `36px`
- **Body Text:** `15px` to `17px`
- **Small Text:** `13px` (`0.8125rem`)

## 3. Layout System

The layout is built on a responsive grid that adapts to various screen sizes, ensuring an optimal experience on all devices.

### 3.1. Grid System

The layout is structured around a main container with a maximum width of `1200px`. Content is organized into rows and columns for a modular and flexible structure.

### 3.2. Responsive Breakpoints

- **Small (sm):** `576px`
- **Medium (md):** `768px`
- **Large (lg):** `992px`
- **Extra Large (xl):** `1200px`

## 4. Full Page HTML Structure

This is the complete HTML structure for the main page, including all UI components. You can save this as `index.html`.

```html
'''
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NewsTech Style - UI Components</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800&family=Inter:wght@400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Header Component -->
    <header class="site-header">
        <div class="header-container">
            <div class="logo-wrapper">
                <a href="/" class="site-logo">
                    <img src="logo.png" alt="NewsTech Pakistan" class="logo-image">
                </a>
            </div>
            
            <nav class="main-navigation">
                <ul class="nav-menu">
                    <li class="nav-item"><a href="#" class="nav-link">Home</a></li>
                    <li class="nav-item"><a href="#" class="nav-link">Tech</a></li>
                    <li class="nav-item"><a href="#" class="nav-link">Business</a></li>
                    <li class="nav-item"><a href="#" class="nav-link">Special</a></li>
                    <li class="nav-item"><a href="#" class="nav-link">Health</a></li>
                    <li class="nav-item"><a href="#" class="nav-link">Contact</a></li>
                </ul>
            </nav>
            
            <div class="header-actions">
                <button class="search-toggle" aria-label="Search">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"/>
                    </svg>
                </button>
                <button class="mobile-menu-toggle" aria-label="Menu">
                    <span class="hamburger-line"></span>
                    <span class="hamburger-line"></span>
                    <span class="hamburger-line"></span>
                </button>
            </div>
        </div>
    </header>

    <!-- Main Content Area -->
    <main class="main-content">
        <div class="content-container">
            
            <!-- Top News Section -->
            <section class="top-news-section">
                <h2 class="section-heading">Top News</h2>
                
                <!-- Featured Article (Hero) -->
                <article class="article-card article-hero">
                    <a href="#" class="article-link">
                        <div class="article-image-wrapper">
                            <img src="featured-image.jpg" alt="Article Title" class="article-image">
                        </div>
                        <div class="article-content">
                            <span class="article-category category-tech">Tech</span>
                            <h3 class="article-title">10 AI Tools That'll Make You Wonder How You Survived Without Them</h3>
                            <div class="article-meta">
                                <span class="article-author">By <a href="#" class="author-link">News Tech</a></span>
                                <span class="article-date">November 23, 2025</span>
                            </div>
                            <div class="social-share">
                                <a href="#" class="share-btn share-facebook" aria-label="Share on Facebook">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                    </svg>
                                </a>
                                <a href="#" class="share-btn share-twitter" aria-label="Share on Twitter">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                    </svg>
                                </a>
                                <a href="#" class="share-btn share-pinterest" aria-label="Share on Pinterest">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </a>
                </article>

                <!-- Article Grid -->
                <div class="article-grid">
                    <!-- Article Card 1 -->
                    <article class="article-card">
                        <a href="#" class="article-link">
                            <div class="article-image-wrapper">
                                <img src="article-1.jpg" alt="Article Title" class="article-image">
                            </div>
                            <div class="article-content">
                                <span class="article-category category-tech">Tech</span>
                                <h3 class="article-title">My AI Tech Setup Tour: Every Tool I Use Daily (And Why)</h3>
                                <div class="article-meta">
                                    <span class="article-author">By <a href="#" class="author-link">News Tech</a></span>
                                    <span class="article-date">November 20, 2025</span>
                                </div>
                            </div>
                        </a>
                    </article>

                    <!-- Article Card 2 -->
                    <article class="article-card">
                        <a href="#" class="article-link">
                            <div class="article-image-wrapper">
                                <img src="article-2.jpg" alt="Article Title" class="article-image">
                            </div>
                            <div class="article-content">
                                <span class="article-category category-tech">Tech</span>
                                <h3 class="article-title">The Real Cost of 'Free' Apps: What Your Data Is Actually Worth</h3>
                                <div class="article-meta">
                                    <span class="article-author">By <a href="#" class="author-link">News Tech</a></span>
                                    <span class="article-date">November 18, 2025</span>
                                </div>
                            </div>
                        </a>
                    </article>

                    <!-- Article Card 3 -->
                    <article class="article-card">
                        <a href="#" class="article-link">
                            <div class="article-image-wrapper">
                                <img src="article-3.jpg" alt="Article Title" class="article-image">
                            </div>
                            <div class="article-content">
                                <span class="article-category category-special">Special</span>
                                <h3 class="article-title">Google Veo 3 Pricing – Understanding the Credit Cost</h3>
                                <div class="article-meta">
                                    <span class="article-author">By <a href="#" class="author-link">News Tech</a></span>
                                    <span class="article-date">November 15, 2025</span>
                                </div>
                            </div>
                        </a>
                    </article>
                </div>
            </section>
        </div>
    </main>

    <!-- Footer Component -->
    <footer class="site-footer">
        <div class="footer-container">
            <div class="footer-content">
                <div class="footer-section">
                    <h4 class="footer-heading">About</h4>
                    <p class="footer-text">NewsTech Pakistan delivers verified news on tech, business, e-commerce, politics, and more.</p>
                </div>
                <div class="footer-section">
                    <h4 class="footer-heading">Quick Links</h4>
                    <ul class="footer-links">
                        <li><a href="#" class="footer-link">About Us</a></li>
                        <li><a href="#" class="footer-link">Contact</a></li>
                        <li><a href="#" class="footer-link">Privacy Policy</a></li>
                        <li><a href="#" class="footer-link">Terms of Service</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4 class="footer-heading">Follow Us</h4>
                    <div class="social-links">
                        <a href="#" class="social-link" aria-label="Facebook">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                        </a>
                        <a href="#" class="social-link" aria-label="Twitter">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                            </svg>
                        </a>
                        <a href="#" class="social-link" aria-label="Instagram">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p class="copyright">&copy; 2026 NewsTech Pakistan. All rights reserved.</p>
            </div>
        </div>
    </footer>
    <script src="script.js"></script>
</body>
</html>
'''
```

## 5. CSS Stylesheet

This is the complete CSS code. Save this as `styles.css` and link it in your HTML file.

```css
'''
/* ========================================
   NewsTech Style - CSS Stylesheet
   ======================================== */

/* ========================================
   1. CSS RESET & BASE STYLES
   ======================================== */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    /* Color Palette */
    --color-primary: #32373c;
    --color-white: #ffffff;
    --color-light-gray: #ccc;
    --color-border: #ddd;
    --color-accent-blue: #007ee5;
    --color-accent-blue-dark: #1769ff;
    --color-accent-red: #e94826;
    --color-accent-green: #5cb85c;
    --color-text-primary: #2f2d2d;
    --color-text-secondary: #565656;
    --color-background: #ffffff;
    --color-background-light: #f5f5f5;
    
    /* Typography */
    --font-heading: 'Inter Tight', sans-serif;
    --font-body: 'Inter', sans-serif;
    
    /* Font Sizes */
    --font-size-xs: 0.8125rem;    /* 13px */
    --font-size-sm: 0.875rem;     /* 14px */
    --font-size-base: 0.9375rem;  /* 15px */
    --font-size-md: 1rem;         /* 16px */
    --font-size-lg: 1.0625rem;    /* 17px */
    --font-size-xl: 1.25rem;      /* 20px */
    --font-size-2xl: 1.375rem;    /* 22px */
    --font-size-3xl: 1.5rem;      /* 24px */
    --font-size-4xl: 2.25rem;     /* 36px */
    
    /* Spacing */
    --spacing-xs: 0.5rem;
    --spacing-sm: 0.75rem;
    --spacing-md: 1rem;
    --spacing-lg: 1.5rem;
    --spacing-xl: 2rem;
    --spacing-2xl: 2.5rem;
    --spacing-3xl: 3rem;
    
    /* Border Radius */
    --radius-sm: 2px;
    --radius-md: 6px;
    --radius-lg: 20px;
    --radius-full: 50%;
    
    /* Container Width */
    --container-max-width: 1200px;
    
    /* Breakpoints */
    --breakpoint-sm: 576px;
    --breakpoint-md: 768px;
    --breakpoint-lg: 992px;
    --breakpoint-xl: 1200px;
}

body {
    font-family: var(--font-body);
    font-size: var(--font-size-base);
    line-height: 1.6;
    color: var(--color-text-primary);
    background-color: var(--color-background);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s ease;
}

a:hover {
    color: var(--color-accent-blue);
}

img {
    max-width: 100%;
    height: auto;
    display: block;
}

/* ========================================
   2. HEADER STYLES
   ======================================== */

.site-header {
    background-color: var(--color-white);
    border-bottom: 1px solid var(--color-border);
    padding: var(--spacing-md) 0;
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.header-container {
    max-width: var(--container-max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-md);
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.logo-wrapper {
    flex-shrink: 0;
}

.site-logo {
    display: block;
}

.logo-image {
    height: 40px;
    width: auto;
}

.main-navigation {
    flex: 1;
    display: flex;
    justify-content: center;
}

.nav-menu {
    list-style: none;
    display: flex;
    gap: var(--spacing-xl);
    align-items: center;
}

.nav-item {
    position: relative;
}

.nav-link {
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: var(--font-size-base);
    color: var(--color-text-primary);
    padding: var(--spacing-xs) 0;
    display: block;
    transition: color 0.3s ease;
}

.nav-link:hover {
    color: var(--color-accent-blue);
}

.header-actions {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
}

.search-toggle,
.mobile-menu-toggle {
    background: none;
    border: none;
    cursor: pointer;
    padding: var(--spacing-xs);
    color: var(--color-text-primary);
    transition: color 0.3s ease;
}

.search-toggle:hover,
.mobile-menu-toggle:hover {
    color: var(--color-accent-blue);
}

.mobile-menu-toggle {
    display: none;
}

.hamburger-line {
    display: block;
    width: 24px;
    height: 2px;
    background-color: currentColor;
    margin: 5px 0;
    transition: all 0.3s ease;
}

/* ========================================
   3. MAIN CONTENT STYLES
   ======================================== */

.main-content {
    padding: var(--spacing-2xl) 0;
    background-color: var(--color-background-light);
}

.content-container {
    max-width: var(--container-max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-md);
}

.section-heading {
    font-family: var(--font-heading);
    font-size: var(--font-size-2xl);
    font-weight: 700;
    color: var(--color-text-primary);
    margin-bottom: var(--spacing-xl);
    padding-bottom: var(--spacing-sm);
    border-bottom: 2px solid var(--color-accent-blue);
    display: inline-block;
}

/* ========================================
   4. ARTICLE CARD STYLES
   ======================================== */

.article-card {
    background-color: var(--color-white);
    border-radius: var(--radius-md);
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    height: 100%;
}

.article-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.article-link {
    display: block;
    color: inherit;
}

.article-image-wrapper {
    position: relative;
    width: 100%;
    padding-bottom: 56.25%; /* 16:9 aspect ratio */
    overflow: hidden;
    background-color: var(--color-light-gray);
}

.article-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.article-card:hover .article-image {
    transform: scale(1.05);
}

.article-content {
    padding: var(--spacing-lg);
}

.article-category {
    display: inline-block;
    font-family: var(--font-heading);
    font-size: var(--font-size-xs);
    font-weight: 700;
    text-transform: uppercase;
    padding: 0.25rem 0.75rem;
    border-radius: var(--radius-lg);
    margin-bottom: var(--spacing-sm);
    letter-spacing: 0.5px;
}

.category-tech {
    background-color: #007ee5;
    color: var(--color-white);
}

.category-special {
    background-color: #e94826;
    color: var(--color-white);
}

.category-health {
    background-color: #5cb85c;
    color: var(--color-white);
}

.category-business {
    background-color: #f5d47e;
    color: var(--color-text-primary);
}

.article-title {
    font-family: var(--font-heading);
    font-size: var(--font-size-xl);
    font-weight: 700;
    line-height: 1.4;
    color: var(--color-text-primary);
    margin-bottom: var(--spacing-sm);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.article-meta {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    font-size: var(--font-size-sm);
    color: var(--color-text-secondary);
    margin-top: var(--spacing-md);
}

.article-author {
    display: flex;
    align-items: center;
    gap: 0.25rem;
}

.author-link {
    color: var(--color-accent-blue);
    font-weight: 500;
}

.author-link:hover {
    text-decoration: underline;
}

.article-date {
    color: var(--color-text-secondary);
}

/* ========================================
   5. HERO ARTICLE STYLES
   ======================================== */

.article-hero {
    margin-bottom: var(--spacing-2xl);
}

.article-hero .article-title {
    font-size: var(--font-size-3xl);
    -webkit-line-clamp: 3;
}

.article-hero .article-content {
    padding: var(--spacing-xl);
}

/* ========================================
   6. ARTICLE GRID LAYOUT
   ======================================== */

.article-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: var(--spacing-xl);
}

/* ========================================
   7. SOCIAL SHARING STYLES
   ======================================== */

.social-share {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    margin-top: var(--spacing-md);
    padding-top: var(--spacing-md);
    border-top: 1px solid var(--color-border);
}

.share-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: var(--radius-full);
    background-color: var(--color-background-light);
    color: var(--color-text-secondary);
    transition: all 0.3s ease;
}

.share-btn:hover {
    transform: translateY(-2px);
}

.share-facebook:hover {
    background-color: #1877f2;
    color: var(--color-white);
}

.share-twitter:hover {
    background-color: #1da1f2;
    color: var(--color-white);
}

.share-pinterest:hover {
    background-color: #e60023;
    color: var(--color-white);
}

/* ========================================
   8. FOOTER STYLES
   ======================================== */

.site-footer {
    background-color: var(--color-primary);
    color: var(--color-white);
    padding: var(--spacing-3xl) 0 var(--spacing-xl);
    margin-top: var(--spacing-3xl);
}

.footer-container {
    max-width: var(--container-max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-md);
}

.footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: var(--spacing-2xl);
    margin-bottom: var(--spacing-2xl);
}

.footer-heading {
    font-family: var(--font-heading);
    font-size: var(--font-size-lg);
    font-weight: 700;
    margin-bottom: var(--spacing-md);
}

.footer-text {
    font-size: var(--font-size-sm);
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.8);
}

.footer-links {
    list-style: none;
}

.footer-links li {
    margin-bottom: var(--spacing-xs);
}

.footer-link {
    font-size: var(--font-size-sm);
    color: rgba(255, 255, 255, 0.8);
    transition: color 0.3s ease;
}

.footer-link:hover {
    color: var(--color-white);
}

.social-links {
    display: flex;
    gap: var(--spacing-md);
}

.social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: var(--radius-full);
    background-color: rgba(255, 255, 255, 0.1);
    color: var(--color-white);
    transition: all 0.3s ease;
}

.social-link:hover {
    background-color: var(--color-accent-blue);
    transform: translateY(-2px);
}

.footer-bottom {
    padding-top: var(--spacing-xl);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    text-align: center;
}

.copyright {
    font-size: var(--font-size-sm);
    color: rgba(255, 255, 255, 0.6);
}

/* ========================================
   9. RESPONSIVE STYLES
   ======================================== */

@media (max-width: 992px) {
    .main-navigation {
        display: none;
    }
    
    .mobile-menu-toggle {
        display: block;
    }
    
    .article-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: var(--spacing-lg);
    }
    
    .article-hero .article-title {
        font-size: var(--font-size-2xl);
    }
}

@media (max-width: 768px) {
    .header-container {
        padding: 0 var(--spacing-sm);
    }
    
    .content-container {
        padding: 0 var(--spacing-sm);
    }
    
    .article-grid {
        grid-template-columns: 1fr;
    }
    
    .article-title {
        font-size: var(--font-size-lg);
    }
    
    .article-hero .article-title {
        font-size: var(--font-size-xl);
    }
    
    .footer-content {
        grid-template-columns: 1fr;
        gap: var(--spacing-xl);
    }
}

@media (max-width: 576px) {
    .logo-image {
        height: 32px;
    }
    
    .section-heading {
        font-size: var(--font-size-xl);
    }
    
    .article-content {
        padding: var(--spacing-md);
    }
    
    .article-hero .article-content {
        padding: var(--spacing-lg);
    }
}

/* ========================================
   10. UTILITY CLASSES
   ======================================== */

.container {
    max-width: var(--container-max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-md);
}

.text-center {
    text-align: center;
}

.mt-1 { margin-top: var(--spacing-xs); }
.mt-2 { margin-top: var(--spacing-sm); }
.mt-3 { margin-top: var(--spacing-md); }
.mt-4 { margin-top: var(--spacing-lg); }
.mt-5 { margin-top: var(--spacing-xl); }

.mb-1 { margin-bottom: var(--spacing-xs); }
.mb-2 { margin-bottom: var(--spacing-sm); }
.mb-3 { margin-bottom: var(--spacing-md); }
.mb-4 { margin-bottom: var(--spacing-lg); }
.mb-5 { margin-bottom: var(--spacing-xl); }

.button {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-base);
    font-weight: 600;
    text-align: center;
    border: none;
    border-radius: var(--radius-md);
    background-color: var(--color-accent-blue);
    color: var(--color-white);
    cursor: pointer;
    transition: all 0.3s ease;
}

.button:hover {
    background-color: var(--color-accent-blue-dark);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 126, 229, 0.3);
}
'''
```

## 6. JavaScript for Interactivity

This JavaScript code provides interactivity for the mobile menu, search overlay, social sharing, and other features. Save this as `script.js` and link it in your HTML file.

```javascript
'''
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
'''
```

## 7. Conclusion

This document provides all the necessary code and design specifications to recreate the frontend of NewsTech.pk. By using the provided HTML, CSS, and JavaScript, you can build a visually similar and functional user interface. Remember to replace placeholder images and links with your own assets.

## 8. References

[1] NewsTech Pakistan. [https://newstech.pk](https://newstech.pk)
