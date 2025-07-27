# Spotify Clone

A modern, responsive Spotify web application clone built with React, TypeScript, and Styled Components. This project replicates the Spotify desktop interface with a beautiful dark theme and smooth animations.

## Features

- 🎵 **Spotify-like Interface**: Authentic recreation of Spotify's desktop UI
- 🎨 **Modern Design**: Dark theme with gradient backgrounds and smooth animations
- 📱 **Responsive Layout**: Works on desktop and tablet devices
- ⚡ **Interactive Components**: Hover effects and smooth transitions
- 🎯 **Component Architecture**: Well-structured React components with TypeScript

## Components

- **Sidebar**: Navigation menu with playlists and library
- **Top Navigation**: Search bar, premium button, and user profile
- **Main Content**: Music sections with album cards and radio stations
- **Player**: Full-featured music player with controls and progress bar

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **Styled Components** - CSS-in-JS styling
- **Framer Motion** - Smooth animations
- **React Icons** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd spotify-clone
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

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx          # Left navigation sidebar
│   ├── TopNavigation.tsx    # Top navigation bar
│   ├── MainContent.tsx      # Main content area
│   └── Player.tsx           # Bottom player controls
├── App.tsx                  # Main app component
└── index.tsx               # App entry point
```

## Features Implemented

### Sidebar
- Spotify logo
- Navigation menu (Home, Search, Your Library)
- Create playlist and Liked Songs options
- User playlists with colorful icons

### Top Navigation
- Search bar with placeholder text
- Premium and Install App buttons
- Notification and social icons
- User profile button

### Main Content
- Content tabs (All, Music)
- "Made For Tedi" section with personalized playlists
- "Popular radio" section with colorful radio cards
- Responsive grid layout
- Hover animations

### Player
- Album art placeholder
- Playback controls (shuffle, previous, play/pause, next, repeat)
- Progress bar with hover effects
- Volume control
- Additional controls (queue, connect, fullscreen)

## Styling

The application uses Styled Components for styling with:
- Dark theme colors matching Spotify's design
- Smooth transitions and hover effects
- Responsive design principles
- Custom scrollbars
- Gradient backgrounds

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is for educational purposes only. Spotify is a registered trademark of Spotify AB.

## Acknowledgments

- Spotify for the original design inspiration
- React and TypeScript communities
- Styled Components and Framer Motion teams 