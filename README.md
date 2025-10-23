# Password Management & Cybersecurity Tools

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.11-green.svg)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.11-purple.svg)](https://tailwindcss.com/)

A comprehensive, professional cybersecurity toolkit built with modern web technologies. This application provides essential tools for password management, encryption, hashing, network scanning, and security assessment, designed for both educational and professional use. The interface is intuitive, responsive, and follows best practices for security and user experience.

## 🚀 Features

### Password Management
- **Advanced Password Generator**: Create secure, random passwords with customizable length, character types (uppercase, lowercase, numbers, symbols), and strength analysis.
- **Memorable Passwords**: Generate easy-to-remember passphrases using word lists with optional capitalization, numbers, and symbols.
- **PIN Code Generator**: Quick generation of numeric PINs for 2FA or access codes.
- **Password History**: Track recently generated passwords with copy functionality.
- **Password Analyzer**: Assess password strength and provide recommendations.

### Encryption & Cryptography
- **Encryption Tool**: Encrypt and decrypt text using AES and other algorithms with key management.
- **Hashing Tool**: Generate hashes (MD5, SHA-1, SHA-256, etc.) for data integrity verification.
- **Hash Cracker**: Educational tool for demonstrating hash cracking techniques (brute-force, dictionary attacks) – use responsibly.
- **Certificate Manager**: Manage SSL/TLS certificates, view details, and validate chains.

### Security Assessment
- **Network Scanner**: Basic port scanning and network discovery for vulnerability identification.
- **Security Assessment**: Comprehensive scans for common vulnerabilities, misconfigurations, and security posture evaluation.
- **Security Training Module**: Interactive learning paths for encryption fundamentals, network security, and best practices.

### Productivity Tools
- **Smart Notepad**: Encrypted note-taking with auto-save and search functionality.
- **Security News Feed**: Curated updates on cybersecurity threats, best practices, and industry news.

### Additional Features
- **Responsive Design**: Fully mobile-friendly interface with dark/light theme support.
- **Professional UI**: Built with HeroUI components for a modern, accessible experience.
- **Performance Optimized**: Vite-powered build system for fast development and production.
- **Type-Safe Code**: Full TypeScript integration for robust, maintainable code.
- **Security-First**: All tools emphasize ethical use; includes warnings for sensitive operations like hash cracking.

## 🛠 Tech Stack

- **Frontend Framework**: React 18.3.1 with TypeScript 5.7.3
- **Build Tool**: Vite 6.0.11
- **Styling**: Tailwind CSS 4.1.11 with HeroUI (React UI library)
- **Animations**: Framer Motion 11.18.2
- **Icons**: Iconify with Lucide icons
- **Cryptography**: Crypto-JS 4.2.0
- **State Management**: React Hooks (useState, useEffect)
- **Development Tools**: ESLint, Prettier, PostCSS

## 📦 Installation

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn package manager

### Quick Start
1. Clone the repository:
   ```
   git clone https://github.com/YeasineDewan/Password-Management-Cybersecurity-Tools-In-js-.git
   cd Password-Management-Cybersecurity-Tools-In-js-
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal).

### Build for Production
```
npm run build
```

The production build will be generated in the `dist` folder. Serve it with any static file server (e.g., `npx serve dist`).

### Available Scripts
- `npm run dev`: Start development server with hot reload.
- `npm run build`: Build for production.
- `npm run lint`: Run ESLint to check for code issues.
- `npm run preview`: Preview the production build locally.

## 🚀 Usage

### Navigation
- Use the sidebar to switch between tools and sections (Dashboard, Tools, Security, Learning).
- The dashboard provides an overview of security metrics, recent activity, and quick actions.

### Key Tools
1. **Password Generator**:
   - Select tab (Random, Memorable, PIN).
   - Adjust length/options using sliders and checkboxes.
   - Click "Generate Password" and copy to clipboard.

2. **Encryption Tool**:
   - Input text and key.
   - Choose algorithm (AES, etc.).
   - Encrypt/Decrypt and view results.

3. **Hashing Tool**:
   - Enter text or file.
   - Select hash algorithm.
   - Generate and copy hash.

4. **Network Scanner**:
   - Enter target IP/range.
   - Scan ports and view results.

### Best Practices
- Always use strong, unique passwords.
- Store sensitive data securely (e.g., use password managers).
- For educational purposes only; do not use hash cracker on unauthorized systems.
- Review the Security Tips section for ongoing advice.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

### Guidelines
- Ensure code is type-safe and follows ESLint rules.
- Add tests for new features (if applicable).
- Update documentation for changes.
- Maintain security best practices.

For major changes, please open an issue first to discuss.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with love for cybersecurity education.
- Thanks to the open-source community for libraries like React, Vite, and Tailwind CSS.
- Icons from Lucide and HeroUI for the professional UI.

## 📞 Contact

- **Author**: Yeasine Dewan
- **GitHub**: [YeasineDewan](https://github.com/YeasineDewan)
- **Issues**: Report bugs or request features [here](https://github.com/YeasineDewan/Password-Management-Cybersecurity-Tools-In-js-/issues)

---

*This toolkit promotes responsible cybersecurity practices. Always comply with laws and ethical guidelines when using these tools.*
