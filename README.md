# ENUYGUN - AI Powered Trip Planner

A beautiful, mobile-first React application for AI-powered trip planning. Users can chat with an AI assistant to plan their trips, customize itineraries, and view detailed trip information.

## Features

- 🌍 **Landing Page**: Beautiful welcome interface with trip input
- 💬 **AI Chat Interface**: Interactive conversation with AI trip planner
- 📋 **Trip Recommendations**: AI-generated trip suggestions with visual cards
- 📍 **Detailed Trip Plans**: Comprehensive itineraries with maps, accommodations, and activities
- 📱 **Mobile-First Design**: Optimized for mobile devices (390px width)
- 🎨 **Modern UI**: Beautiful gradients, shadows, and smooth animations

## Tech Stack

- **React 18** - Frontend framework
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **CSS3** - Custom styling with gradients and animations
- **Google Fonts** - Inter and Open Sans font families

## Design System

- **Primary Color**: #2DC44D (Green)
- **Typography**: Inter (body), Open Sans (brand)
- **Layout**: Mobile-first, 390px max width
- **Styling**: Custom CSS with modern design patterns

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd trip-planner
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

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── pages/
│   ├── LandingPage.js      # Main landing page
│   ├── LandingPage.css     # Landing page styles
│   ├── ChatPage.js         # AI chat interface
│   ├── ChatPage.css        # Chat page styles
│   ├── TripDetailPage.js   # Trip detail view
│   └── TripDetailPage.css  # Trip detail styles
├── App.js                  # Main app component with routing
├── App.css                 # App-level styles
├── index.css               # Global styles
└── index.js                # App entry point
```

## Pages Overview

### 1. Landing Page (`/`)
- Welcoming interface with "ENUYGUN" branding
- Trip planning input with beautiful background
- Navigation to chat interface

### 2. Chat Page (`/chat`)
- AI conversation interface
- Message history display
- Trip recommendation cards
- Suggested conversation tags

### 3. Trip Detail Page (`/trip-detail`)
- Comprehensive trip information
- Interactive map with location pins
- Detailed itinerary with accommodations and activities
- Beautiful visual layout with images

## Features to Implement (Backend)

- AI chat integration
- Trip data persistence
- User authentication
- Real-time messaging
- Trip booking integration

## Responsive Design

The application is designed mobile-first with:
- Maximum width of 390px for mobile optimization
- Responsive adjustments for smaller screens
- Touch-friendly interface elements
- Optimized scrolling and navigation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is private and proprietary.