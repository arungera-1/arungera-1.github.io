# Arun Gera's Portfolio Website

A modern, responsive portfolio website showcasing professional experience, skills, and projects.

## 📁 File Structure

```
ArunGera/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── README.md           # This file
└── Resume/             # Resume PDFs and documents
```

## 🎨 Features

✨ **Modern Design**: Clean and professional interface with gradient accents
📱 **Responsive**: Fully responsive design works on desktop, tablet, and mobile
🎯 **Smooth Navigation**: Smooth scrolling and active section highlighting
🖼️ **Project Showcase**: Display your best projects with descriptions
⚡ **Interactive**: Form handling, hover effects, and animations
🌐 **Easy Customization**: Simple to update content and styling

## 🚀 Getting Started

### 1. **Open in Browser**
   - Right-click `index.html`
   - Select "Open with" → Choose your preferred browser
   - Or use a live server (see below)

### 2. **Using Live Server (Recommended)**
   - Install "Live Server" extension in VS Code
   - Right-click `index.html`
   - Select "Open with Live Server"
   - Your portfolio will open in the browser automatically

## ✏️ Customization Guide

### **Update Personal Information**

Edit `index.html` and find these sections:

#### Hero Section
```html
<h1 class="hero-title">Hi, I'm Arun Gera</h1>
<p class="hero-subtitle">Full Stack Developer | Software Engineer | Problem Solver</p>
```

#### Contact Information
Search for the "Contact Section" and update:
```html
<a href="mailto:arun@example.com">arun@example.com</a>
<a href="tel:+1234567890">+1 (234) 567-890</a>
<p>Your City, Your State</p>
```

#### About Section
Update the about text with your information:
```html
<p>I'm a passionate software developer with a strong foundation in full-stack development...</p>
```

### **Update Experience**

Find the "Experience Section" and modify the experience cards:
```html
<div class="experience-card">
    <h3>Your Job Title</h3>
    <p class="company">Company Name | Year - Present</p>
    <ul>
        <li>Your achievement</li>
        <li>Another achievement</li>
    </ul>
</div>
```

### **Update Skills**

Locate the "Skills Section" and add your skills:
```html
<div class="skill-category">
    <h3>Your Category</h3>
    <div class="skill-tags">
        <span class="skill-tag">Skill 1</span>
        <span class="skill-tag">Skill 2</span>
    </div>
</div>
```

### **Add Projects**

Find the "Projects Section" and add project cards:
```html
<div class="project-card">
    <div class="project-image">
        <i class="fas fa-icon-name"></i>
    </div>
    <h3>Project Name</h3>
    <p>Project description...</p>
    <div class="project-tags">
        <span>Technology 1</span>
        <span>Technology 2</span>
    </div>
    <div class="project-links">
        <a href="#" class="project-link">Live Demo</a>
        <a href="#" class="project-link">GitHub</a>
    </div>
</div>
```

### **Update Social Links**

Edit the "Social Links" section:
```html
<a href="https://github.com/your-username" target="_blank">
    <i class="fab fa-github"></i>
</a>
```

Available social icons: `github`, `linkedin`, `twitter`, `codepen`, `facebook`, `instagram`, etc.

## 🎨 Color Customization

Edit the color variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;      /* Main accent color */
    --secondary-color: #8b5cf6;    /* Secondary accent */
    --dark-color: #1f2937;         /* Dark text */
    --light-color: #f9fafb;        /* Light background */
    --text-color: #374151;         /* Regular text */
}
```

## 📱 Icon Library

This portfolio uses **Font Awesome 6.4.0**. Browse available icons at: https://fontawesome.com/icons

Common icons:
- `fas fa-globe` - Globe icon
- `fas fa-tasks` - Tasks icon
- `fas fa-database` - Database icon
- `fab fa-github` - GitHub logo
- `fab fa-linkedin` - LinkedIn logo
- `fas fa-envelope` - Email icon
- `fas fa-phone` - Phone icon

## 🔗 Resume Integration

Your resume is located in the `Resume/` folder. To link it:

1. Update the download button in the hero section:
```html
<a href="Resume/RenderCV_EngineeringResumes_Theme (4).pdf" download class="btn btn-primary">
    Download Resume
</a>
```

2. Or create a function in `script.js` to open it:
```javascript
function openResume() {
    window.open('Resume/RenderCV_EngineeringResumes_Theme (4).pdf', '_blank');
}
```

## 📬 Contact Form Setup

The contact form now supports:
- ✉️ **Email** - Automatic email delivery to your inbox using EmailJS
- 📱 **WhatsApp** - Direct WhatsApp messaging with visitors

### Quick Email Setup (3 Steps)

1. Create free EmailJS account at https://emailjs.com/
2. Connect Gmail and create an email template
3. Update your credentials in `script.js`

👉 **Quick Start:** Open [QUICK_SETUP.md](QUICK_SETUP.md)

### WhatsApp Setup

Update your WhatsApp number in `index.html` (around line 221):
```html
<a href="https://wa.me/919876543210" target="_blank">Chat on WhatsApp</a>
```
Format: Country code + Number (no +, spaces, or dashes)
- Example: `919876543210` for +91 9876543210

---

## 📚 Documentation Guide Files

| File | Purpose |
|------|---------|
| [QUICK_SETUP.md](QUICK_SETUP.md) | ⚡ 3-step setup guide (start here!) |
| [EMAIL_SETUP_GUIDE.md](EMAIL_SETUP_GUIDE.md) | 📧 Detailed EmailJS installation & configuration |
| [CREDENTIALS_TEMPLATE.md](CREDENTIALS_TEMPLATE.md) | 🔑 Where to find your EmailJS credentials |
| [FLOW_DIAGRAM.md](FLOW_DIAGRAM.md) | 🔄 Visual flow diagrams of email & WhatsApp |

## 📊 Analytics Integration

Add Google Analytics to track visitors:

1. Create a Google Analytics account
2. Add this to the `<head>` section of `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

Replace `GA_ID` with your Google Analytics tracking ID.

## 🚀 Deployment

### **GitHub Pages (Free)**
1. Create a GitHub repository named `username.github.io`
2. Push your portfolio files
3. Your site will be live at `https://username.github.io`

### **Netlify (Free)**
1. Go to https://www.netlify.com/
2. Drag and drop your folder
3. Get a live URL instantly

### **Vercel (Free)**
1. Go to https://vercel.com/
2. Import your GitHub repository
3. Auto-deploys on pushes

## 🎯 SEO Optimization

Update the meta tags in `index.html`:

```html
<meta name="description" content="Arun Gera - Full Stack Developer Portfolio">
<meta name="keywords" content="developer, portfolio, web development">
<meta name="author" content="Arun Gera">
<meta property="og:title" content="Arun Gera - Portfolio">
<meta property="og:description" content="Full Stack Developer showcasing projects and experience">
```

## 🐛 Troubleshooting

### Icons not showing?
- Make sure Font Awesome CDN link is active in `index.html`
- Check internet connection (CDN requires online access)

### Styles not applying?
- Clear browser cache (Ctrl+Shift+Del)
- Hard refresh (Ctrl+Shift+R)

### Form not working?
- Check browser console for errors (F12)
- Ensure form fields have correct input types

## 📚 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

Feel free to use this template for your portfolio!

## 🤝 Support

For questions or improvements, feel free to reach out through the contact form.

---

**Happy showcasing! 🎉**
