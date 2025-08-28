# Aurora Portfolio Template 🌟

A stunning, responsive portfolio website template inspired by the magical beauty of Aurora Borealis. Perfect for photographers, designers, digital artists, and creative professionals.

## ✨ Features

- **Modern Design**: Clean, minimalist design with Aurora-inspired color palette
- **Dark Mode**: Built-in dark/light theme toggle with system preference detection
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Portfolio Filtering**: Interactive portfolio gallery with category filtering
- **Smooth Animations**: Elegant scroll animations and hover effects
- **Contact Form**: Functional contact form with validation
- **SEO Optimized**: Semantic HTML5 structure for better search engine visibility
- **Fast Loading**: Optimized CSS and JavaScript for quick page loads

## 🎨 Color Palette

The Aurora theme uses a carefully selected color palette that captures the essence of the Aurora Borealis:

- **Primary**: `#00A7E1` (Bright cyan-blue)
- **Secondary**: `#96F55E` (Bright green)
- **Accent**: `#AF39A5` (Purple-magenta)
- **Background**: `#101429` (Dark blue-black)
- **Secondary Background**: `#080A1A` (Very dark blue)

## 📁 File Structure

```
D:\website template\Aurora\
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Main stylesheet with Aurora theme
├── js/
│   └── script.js       # JavaScript functionality
├── images/
│   ├── portfolio/      # Portfolio images
│   ├── blog/          # Blog post images
│   └── profile.jpg    # Profile picture
└── README.md          # This file
```

## 🚀 Getting Started

### 1. Setup Files
All files are already properly linked and ready to use. The structure includes:
- `index.html` - Main HTML file with semantic structure
- `css/style.css` - Complete styling with Aurora color palette
- `js/script.js` - All interactive functionality

### 2. Customize Content

#### Personal Information
Edit the following sections in `index.html`:

**Hero Section:**
- Update the title and description
- Modify the call-to-action buttons

**About Section:**
- Replace profile image (`images/profile.jpg`)
- Update the bio text
- Modify skill levels and names

**Contact Section:**
- Update contact information (email, phone, location)
- Modify social media links

#### Portfolio
- Add your portfolio images to `images/portfolio/`
- Update the portfolio items in the HTML
- Modify categories and filter buttons as needed

#### Blog
- Add blog post images to `images/blog/`
- Update blog post content and links

### 3. Add Your Images

**Required Image Sizes:**
- Portfolio images: 800x600px (4:3 ratio)
- Blog images: 800x450px (16:9 ratio)
- Profile image: 400x400px (square)

**Image Naming Convention:**
- Portfolio: `portfolio-1.jpg`, `portfolio-2.jpg`, etc.
- Blog: `blog-1.jpg`, `blog-2.jpg`, etc.
- Profile: `profile.jpg`

### 4. Customize Colors (Optional)

To modify the Aurora color palette, edit the CSS variables in `css/style.css`:

```css
:root {
  --primary-color: #00A7E1;      /* Change primary color */
  --secondary-color: #96F55E;     /* Change secondary color */
  --accent-color: #AF39A5;       /* Change accent color */
  /* ... other variables */
}
```

## 🛠️ Features Explained

### Dark Mode Toggle
- Automatic detection of system preference
- Manual toggle button in the header
- Smooth transitions between themes
- Persistent user preference

### Portfolio Filtering
- Click filter buttons to show specific categories
- Smooth animations when filtering
- Responsive grid layout

### Smooth Scrolling
- Navigation links scroll smoothly to sections
- Scroll-to-top button appears after scrolling
- Active navigation link updates based on scroll position

### Contact Form
- Client-side validation
- Success/error notifications
- Responsive design

### Mobile Navigation
- Hamburger menu for mobile devices
- Slide-in navigation drawer
- Touch-friendly interface

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Android Chrome)

## 🎯 SEO Features

- Semantic HTML5 structure
- Meta tags for description and viewport
- Proper heading hierarchy
- Alt text placeholders for images
- Clean URL structure

## 📄 Customization Guide

### Adding New Portfolio Items

1. Add the image to `images/portfolio/`
2. Copy an existing portfolio item in the HTML
3. Update the image src, title, category, and data-category attributes

Example:
```html
<div class="portfolio__item" data-category="your-category">
    <div class="portfolio__image">
        <img src="images/portfolio/your-image.jpg" alt="Your Project">
        <div class="portfolio__overlay">
            <div class="portfolio__content">
                <h3 class="portfolio__title">Your Project Title</h3>
                <p class="portfolio__category">Your Category</p>
                <a href="#" class="portfolio__link">
                    <i class="fas fa-external-link-alt"></i>
                </a>
            </div>
        </div>
    </div>
</div>
```

### Adding New Filter Categories

1. Add a new filter button:
```html
<button class="filter-btn" data-filter="new-category">New Category</button>
```

2. Update portfolio items with the new data-category attribute

### Modifying Animations

Animation timing can be adjusted in the CSS variables:
```css
:root {
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
  --transition-slow: 0.5s ease;
}
```

## 🔧 Technical Notes

### CSS Framework
- Uses CSS Grid and Flexbox for layout
- CSS custom properties (variables) for theming
- Mobile-first responsive design approach

### JavaScript
- Vanilla JavaScript (no frameworks required)
- Modern ES6+ features
- Intersection Observer API for animations
- Local Storage for theme persistence

### Performance
- Optimized CSS with minimal specificity
- Efficient JavaScript with event delegation
- Lazy loading ready (data-src attributes)
- Compressed and optimized code

## 📞 Support

For questions or support regarding this template:
- Check the code comments for detailed explanations
- Modify the template according to your needs
- Test thoroughly on different devices and browsers

## 🌟 Tips for Best Results

1. **High-Quality Images**: Use crisp, high-resolution images for portfolio
2. **Consistent Branding**: Maintain consistent colors and fonts
3. **Regular Updates**: Keep portfolio and blog content fresh
4. **Performance**: Optimize images for web (WebP format recommended)
5. **Testing**: Test on multiple devices and browsers
6. **Accessibility**: Ensure good color contrast and keyboard navigation

---

**Created with ❤️ for the creative community. Bring your Aurora vision to life! 🌌**