# BUDICONNECT - Buddhist Community Social Network

A Facebook clone built with React, featuring the exact same design system, layout, and functionality but themed for the Buddhist community. The app uses orange as the primary color instead of Facebook's blue.

## Features

✅ **Exact Facebook Design System** - Identical layout, spacing, typography, and visual hierarchy
✅ **Orange Color Scheme** - Facebook's colors with orange (#ff6b35) replacing blue
✅ **Buddhist Community Content** - Dharma talks, meditation sessions, study groups
✅ **Responsive Design** - Works on desktop and mobile devices
✅ **Interactive Posts** - Like, comment, and share functionality
✅ **Real-time Updates** - Dynamic post creation and interaction
✅ **Modern React** - Built with React 18, Vite, and Tailwind CSS

## Screenshots

The app features:
- **Header**: BUDICONNECT logo, search bar, navigation icons, profile menu
- **Left Sidebar**: Navigation menu, shortcuts, footer links
- **Main Feed**: Create post form, interactive posts with images
- **Right Sidebar**: Contacts, groups, events, quick actions

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom Facebook design system
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd budiconnect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Top navigation bar
│   ├── Sidebar.jsx         # Left navigation sidebar
│   ├── Feed.jsx            # Main content feed
│   ├── Post.jsx            # Individual post component
│   ├── CreatePost.jsx      # Post creation form
│   └── RightSidebar.jsx    # Right sidebar with contacts/groups
├── App.jsx                 # Main application component
├── main.jsx                # React entry point
└── index.css               # Global styles and Tailwind imports
```

## Design System

### Colors
- **Primary**: `#ff6b35` (Orange - replaces Facebook blue)
- **Secondary**: `#42b72a` (Green)
- **Background**: `#f0f2f5` (Light gray)
- **Text**: `#050505` (Dark gray)
- **Borders**: `#dddfe2` (Light gray)

### Typography
- **Font Family**: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif
- **Font Sizes**: 12px, 13px, 15px, 17px, 20px, 24px, 28px, 32px
- **Line Heights**: Optimized for readability

### Spacing
- **Base Unit**: 4px
- **Common Spacings**: 8px, 12px, 16px, 20px, 24px, 32px, 48px, 64px

### Components
- **Cards**: White background with subtle shadows and rounded corners
- **Buttons**: Consistent padding, hover states, and transitions
- **Inputs**: Focus states with orange accent color
- **Hover Effects**: Smooth transitions and visual feedback

## Customization

### Changing Colors
Modify the color scheme in `tailwind.config.js`:

```javascript
colors: {
  'fb-orange': '#your-color-here', // Primary color
  'fb-link-hover': '#your-hover-color', // Hover state
}
```

### Adding New Features
The component structure follows Facebook's design patterns:
- Use existing CSS classes for consistency
- Follow the established spacing and typography scale
- Maintain the orange color scheme for primary actions

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Design inspiration from Facebook's interface
- Buddhist community content and themes
- React and Tailwind CSS communities

---

**BUDICONNECT** - Connect with the Buddhist community through mindful social networking. 🙏
