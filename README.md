# QuakeSafe PWA - Offline Earthquake Information System

A Progressive Web App (PWA) designed for Bogo City, Cebu, Philippines to provide offline-first earthquake preparedness information and emergency response tools.

## Features

### Core Functionality
- **Offline-First Architecture**: All critical data cached locally using IndexedDB and Service Workers
- **Safety Guides**: Comprehensive before/during/after earthquake instructions
- **Hazard Maps**: Preloaded PHIVOLCS hazard maps for Bogo City
- **Evacuation Centers**: Location-based finder with distance calculation and directions
- **Emergency Contacts**: Quick access to hotlines and personal emergency contacts
- **Community Reporting**: Submit earthquake reports that sync when online
- **PHIVOLCS Bulletins**: Real-time earthquake updates with offline caching

### Technical Features
- Progressive Web App with installable capability
- Service Worker for offline functionality
- IndexedDB for local data storage
- Automatic background sync when online
- Responsive design for all devices
- Location services integration

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **UI Components**: shadcn/ui with Radix UI
- **Styling**: Tailwind CSS v4
- **Database**: IndexedDB (client-side)
- **PWA**: Service Workers, Web App Manifest
- **TypeScript**: Full type safety

## Getting Started

### Installation

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
\`\`\`

### Environment Variables

No environment variables required for basic functionality. All data is stored locally.

## Project Structure

\`\`\`
app/
├── page.tsx                 # Home page with feature grid
├── safety-guide/           # Earthquake safety instructions
├── hazard-maps/            # PHIVOLCS hazard maps
├── evacuation/             # Evacuation center finder
├── emergency/              # Emergency contacts & SOS
├── report/                 # Community earthquake reporting
├── bulletins/              # PHIVOLCS updates
└── api/
    └── sync/               # API routes for data synchronization

components/
├── ui/                     # shadcn/ui components
└── bottom-nav.tsx          # Bottom navigation component

lib/
├── db.ts                   # IndexedDB utilities
├── sync.ts                 # Data synchronization logic
├── seed-data.ts            # Initial data for offline use
└── service-worker-registration.ts

public/
├── manifest.json           # PWA manifest
├── service-worker.js       # Service worker for offline support
└── *.jpg                   # Hazard map images
\`\`\`

## Data Synchronization

The app uses a hybrid online/offline approach:

1. **Initial Load**: Seeds local database with essential data
2. **Online Mode**: Automatically syncs with PHIVOLCS API every 15 minutes
3. **Offline Mode**: Uses cached data from IndexedDB
4. **Background Sync**: Queues reports and syncs when connection restored

## API Integration

### PHIVOLCS API (Mock Implementation)

The app includes mock API endpoints that simulate PHIVOLCS data:

- `GET /api/sync/bulletins` - Fetch latest earthquake bulletins
- `POST /api/sync/reports` - Submit community earthquake reports

**Note**: In production, these would connect to actual PHIVOLCS APIs.

## Offline Capabilities

All features work offline:
- ✅ Safety guides
- ✅ Hazard maps (preloaded images)
- ✅ Evacuation center locations
- ✅ Emergency contacts
- ✅ Report submission (queued for sync)
- ✅ Cached bulletins

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers with PWA support

## Contributing

This is a demonstration project for Bogo City, Cebu. For production deployment:

1. Integrate with actual PHIVOLCS API
2. Add authentication for report submissions
3. Implement push notifications for critical alerts
4. Add more detailed hazard maps
5. Expand to other municipalities

## License

All rights reserved @Noel Timario

## Acknowledgments

- PHIVOLCS for earthquake data and safety guidelines
- Bogo City Disaster Risk Reduction Office
- shadcn/ui for component library
