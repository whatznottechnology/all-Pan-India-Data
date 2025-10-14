# All India Database - Landing Page 🇮🇳

A modern, mobile-first landing page for India's most comprehensive business database featuring 110+ Crore verified contacts across 140+ categories.

## ✨ Features

- 🎨 **Modern UI/UX** - Clean, attractive design with smooth animations
- 📱 **Mobile-First Design** - Fully responsive across all devices
- 🎭 **Parallax Effects** - Stunning scroll-based parallax animations
- ⚡ **Fast Performance** - Optimized with Vite and React
- 🎯 **Conversion Optimized** - Strategic CTAs and countdown timers
- 🖼️ **Rich Media** - High-quality images and visual elements
- 🔄 **Real-time Updates** - Live countdown timer for offers

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Build Tool**: Vite
- **Backend**: Express.js + Node.js
- **Icons**: Lucide React
- **Animations**: Framer Motion + Tailwind Animate

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/whatznottechnology/all-Pan-India-Data.git
cd all-Pan-India-Data
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including React, Vite, Tailwind CSS, and other dependencies.

## 💻 Running the Project

### Development Mode

To run the project in development mode with hot-reload:

#### On Windows (PowerShell):
```powershell
$env:NODE_ENV="development"
npx tsx server/index.ts
```

#### On macOS/Linux (Terminal):
```bash
NODE_ENV=development npx tsx server/index.ts
```

The application will start on **http://localhost:5000**

### 🌐 Access the Application

Open your browser and navigate to:
```
http://localhost:5000
```

## 📦 Building for Production

### 1. Build the Project

```bash
npm run build
```

This creates optimized production files in the `dist/` directory.

### 2. Start Production Server

```bash
npm start
```

## 🎯 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server (Unix/Mac) |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run check` | Run TypeScript type checking |
| `npm run db:push` | Push database schema changes |

## 📁 Project Structure

```
all-Pan-India-Data/
├── client/                      # Frontend code
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── ui/            # shadcn/ui components
│   │   │   ├── HeroSection.tsx
│   │   │   ├── VideoSection.tsx
│   │   │   ├── ProductSnapshots.tsx
│   │   │   └── ...
│   │   ├── assets/            # Images and static files
│   │   ├── pages/             # Page components
│   │   ├── lib/               # Utility functions
│   │   └── App.tsx            # Main app component
│   └── index.html             # HTML template
├── server/                     # Backend code
│   ├── index.ts               # Server entry point
│   ├── routes.ts              # API routes
│   └── vite.ts                # Vite dev server setup
├── shared/                     # Shared code
│   └── schema.ts              # Database schema
├── package.json               # Dependencies
├── vite.config.ts             # Vite configuration
├── tailwind.config.ts         # Tailwind CSS config
└── tsconfig.json              # TypeScript config
```

## 🎨 Key Components

### HeroSection
- Features countdown timer
- Call-to-action buttons
- Animated hero image with packaging design

### VideoSection
- Interactive banner with play button overlay
- Statistics grid
- Hero banner image showcase

### ProductSnapshots
- **Parallax scrolling effect** on India map section
- Professional category previews
- Excel format previews
- Glassmorphism design

### CategoriesSection
- 140+ business categories
- Icon-based cards
- Benefits showcase

### PricingSection
- One-time payment offer
- Feature highlights
- Package visualization

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory (optional):

```env
NODE_ENV=development
PORT=5000
```

### Vite Configuration

The project uses path aliases for cleaner imports:
- `@/` → `client/src/`
- `@shared/` → `shared/`
- `@assets/` → `client/src/assets/`

## 🐛 Troubleshooting

### Port Already in Use

If port 5000 is already in use:

**Windows PowerShell:**
```powershell
$env:PORT="3000"
npx tsx server/index.ts
```

**macOS/Linux:**
```bash
PORT=3000 npx tsx server/index.ts
```

### Module Not Found Errors

Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

Run type checking first:
```bash
npm run check
```

## 🌟 Features Highlights

### Parallax Scrolling
The "Complete Pan-India Coverage" section features a smooth parallax effect where the India map background moves at a different speed than the content, creating a beautiful 3D depth effect.

### Mobile-First Design
Every component is optimized for mobile devices first, then enhanced for larger screens:
- Responsive typography
- Touch-friendly buttons
- Optimized images
- Adaptive layouts

### Performance Optimizations
- Lazy loading images
- Code splitting
- Optimized bundle size
- Fast page loads

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

**Whatznot Technology**
- Website: [whatznot.com](https://whatznot.com)
- GitHub: [@whatznottechnology](https://github.com/whatznottechnology)

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [Lucide Icons](https://lucide.dev/) - Icon library
- [Vite](https://vitejs.dev/) - Build tool

## 📞 Support

For support, email support@whatznot.com or visit [whatznot.com](https://whatznot.com)

---

**Made with ❤️ by Whatznot Technology**

**India's Most Complete Business Database** - 110Cr+ Verified Contacts | 140+ Categories | Pan India Coverage 🇮🇳
