# NewsTech.pk UI Specification Document

## 1. Introduction

This document provides a comprehensive analysis of the user interface (UI) and frontend design of the website [NewsTech.pk](https://newstech.pk). The purpose of this specification is to serve as a detailed guide for recreating a similar UI, outlining the core design system, layout structure, and key components. The analysis is based on the website as of January 30, 2026.

## 2. Design System

The design system of NewsTech.pk is modern, clean, and content-focused, with a consistent visual language that ensures a cohesive user experience across the site.

### 2.1. Color Palette

The color scheme is minimal and professional, relying on a neutral base with vibrant accent colors for interactive elements and categorization.

| Color       | Hex/RGBA          | Usage                                        |
|-------------|-------------------|----------------------------------------------|
| Dark Gray   | `#32373c`         | Primary text, headings, and UI elements      |
| White       | `#ffffff`         | Backgrounds, text on dark backgrounds        |
| Light Gray  | `#ccc`, `#ddd`    | Borders, dividers, and subtle backgrounds    |
| Accent Blue | `#007ee5`, `#1769ff` | Links and interactive elements               |
| Accent Red  | `#e94826`         | Potentially for alerts or specific categories|
| Accent Green| `#5cb85c`         | Success states or positive actions           |

### 2.2. Typography

The website employs a combination of the "Inter Tight" and "Inter" font families from Google Fonts, creating a clear and readable typographic hierarchy.

| Font Family   | Weights Used      | Usage                                       |
|---------------|-------------------|---------------------------------------------|
| Inter Tight   | 800, 700, 500, 400| Headings and prominent text elements        |
| Inter         | 400, 500, 700     | Body text, metadata, and general content    |

**Font Sizes:**

- **Headings (h1-h3):** Range from `22px` to `36px`.
- **Body Text:** Typically `15px` to `17px`.
- **Small Text:** `13px` or `.875rem` for metadata and secondary information.

### 2.3. Spacing and Sizing

The layout utilizes a consistent spacing system based on rem and pixel units to maintain visual rhythm and balance. Common spacing values include `0.5em`, `1rem`, `2em`, `15px`, `20px`, and `40px` for margins and paddings.

### 2.4. Border Radius

Border-radius is used to create soft, rounded corners on various UI elements, contributing to a modern aesthetic. Common values include `2px`, `6px`, `20px`, and `50%` (for circular elements).

## 3. Layout System

The website is built on a responsive grid system that adapts to different screen sizes, ensuring an optimal viewing experience on both desktop and mobile devices.

### 3.1. Grid System

The layout is structured around a container-based grid system. The main content area is typically constrained within a container with a maximum width of `1200px`. The layout is divided into rows and columns to organize content modules.

### 3.2. Responsive Breakpoints

The following breakpoints are used to adjust the layout for different screen sizes:

- **Small (sm):** `576px`
- **Medium (md):** `768px`
- **Large (lg):** `992px`
- **Extra Large (xl):** `1200px`

### 3.3. Wrapper Classes

Several wrapper classes are used to structure the page and contain different sections:

- `jlc-container`: The main content container.
- `options_layout_wrapper`: A wrapper for the overall layout.
- `navigation_wrapper`: Contains the main navigation menu.
- `search_header_wrapper`: Wraps the search functionality in the header.

## 4. UI Components

The UI is composed of several reusable components that are consistently styled and structured throughout the website.

### 4.1. Header

The header is a prominent component that includes the site logo and main navigation. It uses classes such as `jlc-hmain-w`, `jlc-hop8`, and `jl_base_menu` for styling and structure.

### 4.2. Article Cards

Article cards are the primary way of displaying content. They typically consist of:

- **Featured Image:** A prominent image at the top of the card.
- **Category Badge:** A colored label indicating the article's category (e.g., `jl_f_cat`, `jl_lb1`).
- **Title:** The article title, often styled with `jl_fe_title` and `jl_txt_2row` for multi-line truncation.
- **Metadata:** Author and publication date.
- **Social Sharing Buttons:** Icons for sharing on social media.

### 4.3. Buttons

Buttons are styled with the `.button` class and have a consistent look and feel. They are used for actions such as submitting forms or navigating to other pages.

### 4.4. Category/Tag Badges

Category and tag badges are used to classify content. They are styled with classes like `jl_cat_txt` and `jl_cat61` and often have a colored background to visually distinguish them.

### 4.5. Social Sharing

Social sharing icons are integrated into article cards and other areas of the site, allowing users to easily share content on platforms like Twitter, Facebook, and Pinterest.

### 4.6. Footer

The footer, wrapped in the `jl_foot_wrap` class, contains links to important pages, social media profiles, and copyright information.

## 5. Image Handling

Images are optimized for performance and responsiveness.

- **Lazy Loading:** Images are loaded as the user scrolls down the page to improve initial page load time.
- **Responsive Images:** The `srcset` and `sizes` attributes are used to serve appropriately sized images for different screen resolutions.

## 6. Conclusion

The frontend of NewsTech.pk is a well-crafted example of a modern, content-focused website. By following the specifications outlined in this document, it is possible to recreate a similar UI with a high degree of fidelity. The key is to adhere to the established design system, layout structure, and component patterns.

## 7. References

[1] NewsTech Pakistan. [https://newstech.pk](https://newstech.pk)
