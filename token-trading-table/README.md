# AXIOM Pro - Token Trading Table

A pixel-perfect replica of Axiom Trade's token discovery table built with Next.js 14, TypeScript, and Tailwind CSS. This application provides real-time token price updates, comprehensive filtering, sorting, and a fully responsive design.

## 🚀 Features

### Core Features
- **Three Token Columns**: New Pairs, Final Stretch, and Migrated tokens
- **Real-time Price Updates**: WebSocket mock with smooth color transitions
- **Interactive Components**: Popovers, tooltips, modals, and sorting
- **Loading States**: Skeleton loaders, shimmer effects, progressive loading, and error boundaries
- **Responsive Design**: Fully responsive down to 320px width
- **Performance Optimized**: Memoized components, code splitting, <100ms interactions

### UI Components
- **Navigation Bar**: Search, currency selector, user actions
- **Status Bar**: Real-time metrics, connection status, wallet information
- **Token Cards**: Comprehensive token information with metrics, price changes, and actions
- **Sorting & Filtering**: Multi-field sorting with visual indicators

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Data Fetching**: React Query (TanStack Query)
- **REST API**: Next.js API Routes (`/api/tokens`)
- **WebSocket**: Mock WebSocket service for real-time updates
- **UI Components**: Radix UI (Headless UI)
- **Icons**: Lucide React

## 🔌 API Architecture

### REST API
- **Endpoint**: `GET /api/tokens`
- **Location**: `src/app/api/tokens/route.ts`
- **Features**: 
  - Returns token list with metadata
  - Supports query parameters (category, search)
  - Error handling and proper HTTP status codes

### WebSocket
- **Service**: `src/utils/websocketMock.ts`
- **Hook**: `src/hooks/useWebSocket.ts`
- **Features**:
  - Real-time price updates every 1-3 seconds
  - Connection status management
  - Automatic reconnection handling

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main Pulse page
│   ├── providers.tsx       # Redux & React Query providers
│   └── globals.css         # Global styles
├── components/
│   ├── atoms/              # Basic UI components
│   │   ├── Button.tsx
│   │   ├── Skeleton.tsx
│   │   ├── Shimmer.tsx
│   │   └── ErrorBoundary.tsx
│   ├── molecules/          # Composite components
│   │   ├── Tooltip.tsx
│   │   ├── Popover.tsx
│   │   └── Modal.tsx
│   └── organisms/          # Complex components
│       ├── TokenCard.tsx
│       ├── TokenColumn.tsx
│       ├── Navigation.tsx
│       └── StatusBar.tsx
├── hooks/                  # Custom React hooks
│   ├── useAppDispatch.ts
│   ├── useAppSelector.ts
│   ├── useTokens.ts
│   └── useWebSocket.ts
├── store/                  # Redux store
│   ├── index.ts
│   └── tokenSlice.ts
├── types/                  # TypeScript types
│   └── token.ts
├── utils/                  # Utility functions
│   ├── mockData.ts
│   └── websocketMock.ts
└── lib/                    # Shared utilities
    └── utils.ts
```

## 🎨 Design System

### Color Palette
- **Background**: `#0b0f14` (Dark blue-black)
- **Card Background**: `#111827` (Dark gray)
- **Hover State**: `#1a1f2e` (Lighter gray)
- **Primary**: `#2563eb` (Blue)
- **Success**: `#22c55e` (Green)
- **Error**: `#ef4444` (Red)

### Responsive Breakpoints
- **xs**: 320px (Mobile)
- **sm**: 640px (Tablet)
- **md**: 768px (Small desktop)
- **lg**: 1024px (Desktop)
- **xl**: 1280px (Large desktop)
- **2xl**: 1536px (Extra large)

## 📱 Responsive Design

The application is fully responsive and optimized for all screen sizes:

### Mobile (320px - 639px)
- Single column layout for token columns
- Collapsed navigation menu
- Simplified status bar
- Touch-optimized interactions

### Tablet (640px - 1023px)
- Two-column layout for token columns
- Expanded navigation
- Full status bar with metrics

### Desktop (1024px+)
- Three-column layout for token columns
- Full navigation and status bar
- All features visible

## 🔄 Real-time Updates

The application uses a WebSocket mock service that:
- Updates token prices every 1-3 seconds
- Applies smooth color transitions (green for up, red for down)
- Maintains connection status indicator
- Updates all price-related metrics

## 🎯 Performance Optimizations

1. **Component Memoization**: All components use `React.memo`
2. **Code Splitting**: Automatic with Next.js App Router
3. **Lazy Loading**: Components loaded on demand
4. **Optimized Re-renders**: Redux selectors prevent unnecessary updates
5. **Image Optimization**: Next.js Image component ready
6. **Font Optimization**: Next.js font optimization

## 🧪 Testing & Quality

- **TypeScript**: Strict mode enabled
- **ESLint**: Configured for Next.js
- **Error Boundaries**: Comprehensive error handling
- **Loading States**: Skeleton, shimmer, and progressive loading

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Build Settings** (Auto-detected)
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`

4. **Environment Variables**
   - No environment variables required

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📊 Lighthouse Score

Target: **≥ 90** on both mobile and desktop

### Optimization Checklist
- ✅ Memoized components
- ✅ Code splitting
- ✅ Optimized images
- ✅ Font optimization
- ✅ Minimal JavaScript bundle
- ✅ Efficient state management
- ✅ No layout shifts

## 🎥 Demo Video

**Status**: ⏳ To be added

**Required Content (1-2 minutes):**
- Real-time price updates with color transitions
- Interactive components (tooltips, popovers, modals)
- Sorting functionality demonstration
- Responsive design across breakpoints (320px, 768px, 1920px)
- Loading states (skeleton, shimmer)

**Recording Instructions:**
1. Deploy application to Vercel
2. Record screen using OBS Studio or QuickTime
3. Demonstrate all features listed above
4. Keep video under 2 minutes
5. Upload to YouTube
6. Add link here: `[YouTube Video Link]`

## 📸 Responsive Screenshots

**Status**: ⏳ To be captured

**Required Screenshots:**
- Mobile (320px) - `screenshots/mobile-320px.png`
- Tablet (768px) - `screenshots/tablet-768px.png`
- Desktop (1920px) - `screenshots/desktop-1920px.png`

**Capture Instructions:**
1. Open application in browser
2. Open DevTools (F12)
3. Toggle device toolbar (Ctrl+Shift+M)
4. Set viewport to target width
5. Take full-page screenshot
6. Save to `screenshots/` directory

### Mobile (320px)
![Mobile View](screenshots/mobile-320px.png)
*To be added after deployment*

### Tablet (768px)
![Tablet View](screenshots/tablet-768px.png)
*To be added after deployment*

### Desktop (1920px)
![Desktop View](screenshots/desktop-1920px.png)
*To be added after deployment*

## 🤝 Contributing

This is a project submission. For questions or issues, please contact the repository owner.

## 📝 License

This project is for demonstration purposes.

## 🙏 Acknowledgments

- Design inspiration from [Axiom Trade](https://axiom.trade/pulse)
- Built with Next.js, React, and Tailwind CSS
- UI components from Radix UI

---

**Note**: This is a pixel-perfect replica built for demonstration purposes. All token data is mock data and should not be used for actual trading decisions.
