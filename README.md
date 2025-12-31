# Shoe E-Commerce Landing Page

A modern, responsive landing page for a shoe e-commerce website built with React and Vite. This project features a clean and attractive UI with a navigation bar and hero section showcasing products.

## 🚀 Features

- **Responsive Navigation Bar** - Clean navbar with logo, menu items, and login button
- **Hero Section** - Eye-catching hero section with product showcase and call-to-action buttons
- **Modern UI/UX** - Beautiful and intuitive user interface design
- **Fast Development** - Built with Vite for lightning-fast hot module replacement (HMR)
- **Component-Based Architecture** - Modular React components for easy maintenance

## 🛠️ Tech Stack

- **React** ^19.1.1 - UI library
- **Vite** ^7.1.7 - Build tool and dev server
- **ESLint** - Code linting and quality assurance

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd yt_project1
```

2. Install dependencies:
```bash
npm install
```

## 🎯 Usage

### Development Server

Start the development server with hot reload:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Build for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

### Linting

Run ESLint to check for code quality issues:
```bash
npm run lint
```

## 📁 Project Structure

```
yt_project1/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and other assets
│   │   ├── amazon.png
│   │   ├── flip.png
│   │   ├── heropic.png
│   │   └── nikilogo.png
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Hero_section.jsx
│   │   └── Hero_section.css
│   ├── App.jsx         # Main app component
│   ├── App.css         # App styles
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── eslint.config.js    # ESLint configuration
└── package.json        # Project dependencies
```

## 🎨 Components

### Navbar
- Displays the company logo
- Navigation menu (Menu, Location, About, Contact)
- Login button

### Hero Section
- Main heading and product description
- Call-to-action buttons (Shop Now, Category)
- Company logos (Flipkart, Amazon) indicating availability

## 🔧 Configuration

The project uses Vite as the build tool. Configuration can be modified in `vite.config.js`.

ESLint rules are configured in `eslint.config.js` following modern React best practices.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using React and Vite
