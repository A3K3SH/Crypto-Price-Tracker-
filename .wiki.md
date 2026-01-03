# Project Summary
The Binance Crypto Dashboard is a cryptocurrency tracking application designed for traders seeking real-time market insights. Built with React and Tailwind CSS, it connects to the Binance WebSocket API for live price updates and features advanced charting capabilities. The application includes a robust alert system for significant market events and integrates the Fear & Greed Index, enabling traders to make informed decisions based on real-time data.

# Project Module Description
- **Main Application (`App.jsx`)**: Central component managing application state and integrating various modules, including real-time alerts.
- **Price Dashboard Component (`PriceDashboard.jsx`)**: Displays real-time price data and technical indicators.
- **Technical Indicator Enhanced Component (`TechnicalIndicatorEnhanced.jsx`)**: Shows cross analysis alerts within the Moving Averages section.
- **Change Notifications Component (`ChangeNotifications.jsx`)**: Notifies users of changes in trading pairs or alert conditions.
- **Navigation Bar (`NavigationBar.jsx`)**: Facilitates branding and symbol selection.

# Directory Tree
```
dashboard/
├── README.md               # Project documentation
├── eslint.config.js        # ESLint configuration
├── index.html              # Main HTML file
├── package.json            # Project dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── src/
│   ├── App.jsx             # Main application component with real alerts
│   ├── components/         # UI components
│   │   ├── AlertIcon.jsx                # Reusable alert icon component
│   │   ├── ChangeNotifications.jsx       # Notifications for changes
│   │   ├── TechnicalIndicatorEnhanced.jsx # Enhanced component for moving averages with alerts
│   │   ├── NavigationBar.jsx             # Navigation component
│   │   ├── PriceDashboard.jsx            # Integrated price dashboard
│   │   ├── PriceCard.jsx                 # Displays price information
│   │   ├── HourlyPerformance.jsx         # Displays hourly performance
│   ├── data/               # No longer contains mock data
│   ├── index.css           # Global styles with dark mode support
│   ├── main.jsx            # Entry point for React
│   └── utils/              # Utility functions
│       ├── binanceAPI.js   # Binance API utilities
│       ├── priceFormatter.js # Smart price formatting utility
│       ├── technicalIndicators.js # Technical indicators calculations
│       ├── fearGreedAPI.js # API utilities for real Fear & Greed Index data
├── tailwind.config.js      # Tailwind CSS configuration
└── vite.config.js          # Vite configuration
```

# File Description Inventory
- **`README.md`**: Overview of the project, installation instructions, and usage.
- **`eslint.config.js`**: Configuration for ESLint to ensure code quality.
- **`index.html`**: Main HTML file serving the React application.
- **`package.json`**: Lists project dependencies and provides scripts for running the application.
- **`postcss.config.js`**: Configuration for PostCSS processing.
- **`src/`**: Contains all source code for the application.
- **`src/App.jsx`**: Main React component orchestrating the application and managing real alerts.
- **`src/components/`**: Contains all reusable UI components.
- **`src/index.css`**: Global styles including dark mode support.
- **`src/utils/`**: Utility functions for interacting with the Binance API, calculating technical indicators, and formatting prices.
- **`src/utils/fearGreedAPI.js`**: API utilities for fetching real Fear & Greed Index data, with no dummy data.
- **`tailwind.config.js`**: Configuration for Tailwind CSS, including dark mode support.
- **`vite.config.js`**: Configuration for Vite, the build tool used for the project.

# Technology Stack
- **Frontend**: React, Tailwind CSS
- **State Management**: React hooks
- **API**: Binance WebSocket API, Fear & Greed Index API
- **Build Tool**: Vite
- **Linting**: ESLint

# Usage
1. **Install Dependencies**: Run the command to install all necessary packages.
2. **Build the Application**: Use the build command to compile the application.
3. **Run the Application**: Start the application to view it in a browser.
