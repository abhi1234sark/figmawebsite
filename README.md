# Figma Prototype Assignment

A React.js application that replicates the Figma prototype with two interactive widgets: About Me and Gallery sections.

## Features

### About Me Widget
- Three clickable tabs: "About Me", "Experiences", and "Recommended"
- Scrollable content area with personal information
- Smooth tab switching with active state indicators
- Dark theme with rounded corners and shadows

### Gallery Widget
- Add new images functionality with "+ ADD IMAGE" button
- Left/right arrow navigation through images
- Three visible images at a time with grayscale effect
- Hover effects and smooth transitions
- Image counter showing current position

## Technology Stack
- React.js 18.2.0
- Tailwind CSS for styling
- Responsive design for laptop screens (768px+)

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd figma-prototype-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── AboutMeWidget.js    # About Me widget with tabs
│   └── GalleryWidget.js    # Gallery widget with image management
├── App.js                  # Main application component
├── index.js               # Application entry point
└── index.css              # Global styles and Tailwind imports
```

## Features Implemented

✅ **About Me Widget**
- Three functional tabs with different content
- Scrollable text content
- Active tab highlighting
- Dark theme styling

✅ **Gallery Widget**
- Add new images functionality
- Navigation arrows (left/right)
- Three-image display with cycling
- Grayscale effect on images
- Hover effects and transitions
- Image counter

✅ **Responsive Design**
- Optimized for laptop screens (768px+)
- Left side remains empty as per requirements
- Right side contains both widgets

✅ **UI/UX**
- Dark theme matching the prototype
- Rounded corners and shadows
- Smooth transitions and hover effects
- Proper spacing and typography

## Deployment

The application can be deployed to:
- Vercel
- Netlify
- Render
- Any static hosting service

For Vercel deployment:
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch

## Assignment Requirements Met

- ✅ React.js implementation
- ✅ Tailwind CSS for styling
- ✅ Responsive design for laptop screens
- ✅ Two main widgets (About Me & Gallery)
- ✅ Three tabs in About Me widget
- ✅ Add image functionality in Gallery
- ✅ Navigation controls in Gallery
- ✅ Dark theme with proper styling
- ✅ Interactive elements and effects
- ✅ Proper widget alignment
