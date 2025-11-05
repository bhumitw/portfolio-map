# 🏴‍☠️ Interactive Fantasy Map Portfolio

An interactive React portfolio website styled as a fantasy treasure map adventure. Navigate through different areas to discover the explorer's skills, experience, and projects in an immersive pirate-themed experience.

## ✨ Features

- **Interactive Map Areas**: Click on different regions to explore portfolio sections
- **Pirate Theme**: Complete with treasure map aesthetics, pirate fonts, and nautical styling
- **Smooth Animations**: Powered by Framer Motion for engaging transitions
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile devices
- **Background Music**: Optional atmospheric audio (toggleable)
- **Easter Egg**: Hidden treasure for the curious explorers
- **Modal System**: Parchment-style scroll modals for content display

## 🗺️ Map Regions

1. **About the Explorer** - Personal introduction and background
2. **Isle of Skills** - Technical skills and proficiencies with animated progress bars
3. **Work Experience Bay** - Professional journey timeline
4. **Project Archipelago** - Showcase of completed projects with filtering
5. **Legend** - Contact information and map symbol explanations
6. **Hidden Kraken's Lair** - Secret Easter egg (can you find it?)

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: TailwindCSS with custom pirate theme
- **Animations**: Framer Motion
- **Fonts**: Pirata One, Uncial Antiqua (Google Fonts)
- **Build Tool**: Vite
- **Package Manager**: npm

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-map
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── MapArea.jsx          # Interactive map area component
│   ├── ScrollModal.jsx      # Modal with scroll styling
│   └── sections/
│       ├── AboutExplorer.jsx
│       ├── Skills.jsx
│       ├── WorkExperience.jsx
│       ├── Projects.jsx
│       ├── Legend.jsx
│       └── EasterEgg.jsx
├── App.jsx                  # Main application component
├── index.css               # Global styles and Tailwind imports
└── main.jsx                # Application entry point

public/
├── empty_render.png        # Main map background image
└── Leave Her Johnny.mp3    # Background music
```

## 🎨 Customization

### Updating Content

1. **Personal Information**: Edit the content in each section component
2. **Contact Details**: Update email and social links in `Legend.jsx`
3. **Skills**: Modify the skills array in `Skills.jsx`
4. **Projects**: Add/edit projects in `Projects.jsx`
5. **Work Experience**: Update the experiences array in `WorkExperience.jsx`

### Map Areas

Map area coordinates are defined in `App.jsx`. To modify clickable regions:

1. Update the `coords` property for each area
2. Adjust `titlePosition` for label placement
3. The coordinates correspond to the background image dimensions

### Styling

- **Colors**: Modify the parchment and gold color palettes in `tailwind.config.js`
- **Fonts**: Change font families in the Tailwind config
- **Animations**: Customize Framer Motion animations in each component

### Assets

- **Map Background**: Replace `public/empty_render.png` with your custom map
- **Music**: Replace `public/Leave Her Johnny.mp3` with your preferred audio
- **Coordinates**: Update map area coordinates to match your new background

## 🎵 Audio Features

- Background music auto-loops at 30% volume
- Click sounds for interactive elements
- Music toggle button in top-right corner
- All audio respects browser autoplay policies

## 🐙 Easter Egg

There's a hidden clickable area on the map that reveals a special message. Can you find the Kraken's lair?

## 🌐 Deployment

This project is optimized for deployment on:

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your GitHub repo for automatic deployments
- **GitHub Pages**: Use the `gh-pages` package
- **Any static hosting**: Upload the contents of `dist` folder

### Environment Variables

No environment variables required for basic functionality.

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

### Browser Support

- Chrome/Chromium 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📧 Contact

For questions about this portfolio template or collaboration opportunities:

- Email: captain@yourname.com
- LinkedIn: [Your LinkedIn]
- GitHub: [Your GitHub]

---

⚓ *"Not all those who wander are lost, but those who code are definitely having fun!"* ⚓