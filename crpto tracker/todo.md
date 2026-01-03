# Crypto Price Tracker - Development Plan

## Design Guidelines

### Design References (Primary Inspiration)
- **CoinMarketCap.com**: Clean data presentation, professional charts
- **TradingView.com**: Advanced charting, technical analysis focus
- **Style**: Futuristic Minimalism + Vibrant Accents + Data-Driven Design

### Color Palette (DISTINCT from reference dashboard)
- Primary: #0F172A (Slate Black - background)
- Secondary: #1E293B (Deep Slate - cards/sections)
- Accent 1: #06B6D4 (Cyan - primary highlights)
- Accent 2: #8B5CF6 (Purple - secondary highlights)
- Accent 3: #F59E0B (Amber - warning/attention)
- Success: #10B981 (Emerald - positive values)
- Danger: #EF4444 (Red - negative values)
- Text Primary: #F8FAFC (Off-White)
- Text Secondary: #94A3B8 (Slate Gray)

### Typography
- Heading1: Inter font-weight 800 (42px) - Bold, modern
- Heading2: Inter font-weight 700 (32px)
- Heading3: Inter font-weight 600 (24px)
- Body/Normal: Inter font-weight 400 (15px)
- Body/Emphasis: Inter font-weight 600 (15px)
- Navigation: Inter font-weight 700 (14px)
- Monospace: JetBrains Mono font-weight 500 (14px) - for prices/numbers

### Key Component Styles
- **Buttons**: Cyan gradient background, white text, 6px rounded, hover: scale + glow effect
- **Cards**: Deep slate with subtle border, 16px rounded, hover: lift with cyan glow
- **Forms**: Transparent with bottom cyan border, focus: glow effect
- **Badges**: Rounded-full with gradient backgrounds, subtle shadows

### Layout & Spacing
- Hero section: Compact header with ticker tape animation
- Main grid: Asymmetric 2-column layout (60/40 split)
- Section padding: 48px vertical, 32px horizontal
- Card hover: Lift 4px with cyan/purple glow, 200ms transition
- Border radius: Consistent 16px for cards, 8px for buttons

### Unique Visual Elements
1. **Animated gradient borders** on active cards
2. **Glowing indicators** for live data updates
3. **Floating action buttons** with blur backdrop
4. **Ticker tape** animation for multiple pairs
5. **Radial gradients** for chart backgrounds
6. **Pulse animations** on price changes
7. **Glassmorphism effects** on overlays

### Images to Generate
1. **hero-crypto-abstract.jpg** - Abstract cryptocurrency network visualization with cyan/purple tones (Style: digital art, futuristic)
2. **chart-background-gradient.jpg** - Subtle gradient background for chart areas (Style: abstract, dark with cyan accents)
3. **crypto-icon-btc.png** - Modern Bitcoin icon with glow effect (Style: minimalist, transparent background)
4. **crypto-icon-eth.png** - Modern Ethereum icon with glow effect (Style: minimalist, transparent background)
5. **pattern-grid.png** - Subtle grid pattern overlay for backgrounds (Style: geometric, low opacity)
6. **logo-tracker.png** - App logo with crypto theme (Style: modern, gradient, transparent)

---

## Development Tasks

### Phase 1: Setup & Foundation
1. Initialize Shadcn-ui template with TypeScript
2. Install dependencies: recharts, lucide-react, date-fns
3. Generate all 6 images using ImageCreator
4. Setup Tailwind config with custom colors and animations
5. Create global styles with glassmorphism and glow effects

### Phase 2: Core Components (Renamed & Redesigned)
6. **LiveTickerBar.tsx** - Animated ticker tape showing multiple crypto prices
7. **MarketOverviewCard.tsx** - Main price display with real-time updates
8. **TechnicalMetricsPanel.tsx** - Technical indicators in grid layout
9. **ChartViewport.tsx** - Candlestick charts with custom styling
10. **AlertFeed.tsx** - Notification system with slide-in animations
11. **TimeframeSelector.tsx** - Pill-style timeframe switcher
12. **SentimentGauge.tsx** - Fear & Greed Index with radial display

### Phase 3: Utility Functions
13. Copy and adapt binanceAPI.js utilities
14. Copy and adapt technicalIndicators.js calculations
15. Copy and adapt fearGreedAPI.js integration
16. Create priceFormatter.ts with TypeScript types

### Phase 4: Main Application
17. **MainApp.tsx** - Root component with asymmetric layout
18. **TopNavigation.tsx** - Compact header with symbol selector
19. Integrate WebSocket connections for live data
20. Implement state management with React hooks
21. Add responsive breakpoints (mobile-first approach)

### Phase 5: Advanced Features
22. **MovingAveragesWidget.tsx** - Compact MA display with sparklines
23. **BollingerBandsWidget.tsx** - BB visualization with zones
24. **PerformanceTimeline.tsx** - Hourly performance with bar charts
25. **StochRSIIndicator.tsx** - Stochastic RSI with signal zones
26. **MACDIndicator.tsx** - MACD with histogram visualization

### Phase 6: Polish & Optimization
27. Add loading skeletons with shimmer effects
28. Implement error boundaries and fallbacks
29. Add smooth transitions and micro-interactions
30. Optimize re-renders with React.memo
31. Add keyboard shortcuts for power users
32. Implement dark mode toggle (default: dark)

### Phase 7: Testing & Deployment
33. Run lint checks and fix issues
34. Test WebSocket reconnection logic
35. Verify responsive design on all breakpoints
36. Test all technical indicators accuracy
37. Final build and preview

---

## Key Differences from Reference Dashboard

### Layout Structure
- **Reference**: Vertical stacking with full-width sections
- **New**: Asymmetric 2-column grid with sidebar panels

### Color Scheme
- **Reference**: Gray/Pink/Red gradients
- **New**: Slate/Cyan/Purple with vibrant accents

### Component Naming
- **Reference**: PriceDashboard, NavigationBar, TechnicalIndicatorEnhanced
- **New**: MarketOverviewCard, TopNavigation, TechnicalMetricsPanel

### Visual Style
- **Reference**: Dark gradients with neon glows
- **New**: Glassmorphism with animated gradient borders

### Typography
- **Reference**: Mixed fonts with standard weights
- **New**: Inter font family with consistent hierarchy

### Interactions
- **Reference**: Standard hover effects
- **New**: Glow effects, scale transforms, pulse animations

### Layout Approach
- **Reference**: Traditional dashboard sections
- **New**: Asymmetric grid with floating elements