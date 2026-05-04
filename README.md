# Civil Engineer Website

A professional, modern website for a civil engineering business built with React.js and Vite.

## 🏗️ Features

- **Responsive Design** - Works seamlessly on all devices (desktop, tablet, mobile)
- **Modern UI/UX** - Clean, professional design with smooth animations
- **Hero Section** - Eye-catching landing page with key statistics
- **Services Showcase** - Detailed presentation of civil engineering services
- **Portfolio/Projects** - Filterable project gallery with categories
- **About Section** - Professional profile with qualifications and values
- **Contact Form** - Easy-to-use contact form for client inquiries
- **Smooth Navigation** - Fixed header with smooth scroll to sections
- **Professional Footer** - Comprehensive footer with contact information

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd civil-engineer-site
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   The application will automatically open at `http://localhost:3000`

### Build for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be in the `dist` folder.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
civil-engineer-site/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Header.css
│   │   ├── Hero.jsx             # Landing section
│   │   ├── Hero.css
│   │   ├── Services.jsx         # Services showcase
│   │   ├── Services.css
│   │   ├── Projects.jsx         # Portfolio section
│   │   ├── Projects.css
│   │   ├── About.jsx            # About section
│   │   ├── About.css
│   │   ├── Contact.jsx          # Contact form
│   │   ├── Contact.css
│   │   ├── Footer.jsx           # Footer
│   │   └── Footer.css
│   ├── App.jsx                  # Main app component
│   ├── App.css
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #1a5490;      /* Main blue color */
  --secondary-color: #f39c12;    /* Orange accent */
  --dark-color: #2c3e50;         /* Dark gray */
  --light-color: #ecf0f1;        /* Light gray */
}
```

### Updating Content

1. **Contact Information:** Edit `src/components/Footer.jsx` and `src/components/Contact.jsx`
2. **Services:** Modify the services array in `src/components/Services.jsx`
3. **Projects:** Update the projects array in `src/components/Projects.jsx`
4. **About Content:** Edit `src/components/About.jsx`
5. **Hero Section:** Customize stats and text in `src/components/Hero.jsx`

### Adding Your Logo

Replace the text logo in `src/components/Header.jsx` with your image:

```jsx
<div className="logo">
  <img src="/path-to-your-logo.png" alt="Company Logo" />
</div>
```

## 📧 Contact Form Integration

The contact form is currently set up with client-side validation. To make it functional:

### Option 1: Email Service (EmailJS)
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Install EmailJS: `npm install @emailjs/browser`
3. Update the form submission in `Contact.jsx`

### Option 2: Backend Integration
Connect to your own backend API by modifying the `handleSubmit` function in `Contact.jsx`

### Option 3: Form Services
Use services like:
- Formspree
- Netlify Forms
- Google Forms

## 🌐 Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/civil-engineer-site",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

## 🛠️ Technologies Used

- **React** - JavaScript library for building user interfaces
- **Vite** - Next-generation frontend tooling
- **CSS3** - Modern styling with animations and transitions
- **JavaScript ES6+** - Modern JavaScript features

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

This project is free to use for personal and commercial purposes.

## 🤝 Support

For questions or support, please contact:
- Email: info@cesolutions.com
- Phone: +1 (555) 123-4567

---

**Built with ❤️ for professional civil engineering services**

