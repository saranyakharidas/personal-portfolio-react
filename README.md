# React Portfolio Website

A modern, responsive portfolio website built with React and Vite, showcasing frontend development skills and projects.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Clean and professional design using Bootstrap and custom CSS
- **React Components**: Modular component-based architecture
- **Fast Performance**: Built with Vite for lightning-fast development and builds
- **SEO Friendly**: Optimized for search engines
- **Contact Form**: Functional contact form with form validation
- **Portfolio Gallery**: Interactive portfolio section with filtering
- **Skills Showcase**: Visual representation of technical skills
- **Resume Section**: Professional resume with education and experience details

## 🛠️ Technologies Used

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3, Bootstrap 5
- **Icons**: Bootstrap Icons
- **Animations**: AOS (Animate On Scroll)
- **Routing**: React Router DOM
- **Form Handling**: React Hooks
- **Deployment**: Ready for deployment on Netlify, Vercel, or any static hosting

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (version 16 or higher)
- npm or yarn package manager

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/saranyakharidas/personal-portfolio-react.git
   cd personal-portfolio-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the website.

## 📜 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint for code quality checks

## 📁 Project Structure

```
react-portfolio/
├── public/
│   ├── assets/
│   │   ├── css/
│   │   ├── img/
│   │   ├── js/
│   │   └── vendor/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── Header.css
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Resume.jsx
│   │   └── Services.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── style.css
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## 🎨 Customization

### Personal Information
Update the following files to customize the portfolio with your information:

- `src/pages/About.jsx` - Personal introduction and skills
- `src/pages/Resume.jsx` - Education and professional experience
- `src/pages/Contact.jsx` - Contact information and social links
- `src/pages/Portfolio.jsx` - Project showcase

### Styling
- `src/style.css` - Main stylesheet
- `src/App.css` - Component-specific styles
- `public/assets/css/style.css` - Additional styles

### Images
Replace placeholder images in `public/assets/img/` with your own:
- Profile picture
- Portfolio project screenshots
- Background images

## 🚀 Deployment

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

### Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect and build the project

### Other Platforms
The built files in the `dist` folder can be deployed to any static hosting service.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Saranya K H**
- Email: saranyakh307@gmail.com
- LinkedIn: [linkedin.com/in/saranya-k-h-7377b684](https://linkedin.com/in/saranya-k-h-7377b684)
- Location: Near Govt Cyberpark, Calicut, Kerala

## 🙏 Acknowledgments

- Template based on [BootstrapMade Kelly](https://bootstrapmade.com/kelly-free-bootstrap-cv-resume-html-template/)
- Icons by [Bootstrap Icons](https://icons.getbootstrap.com/)
- Animations by [AOS](https://michalsnik.github.io/aos/)
