# Luron AI - Voice Receptionist Prototype

**Name:** Sems Polat  
**GitHub Username:** semspolat  
**PRD Link:** [CS1060 Luron AI PRD](https://docs.google.com/document/d/your-prd-link)  
**Deployed URL:** [Will be deployed to Vercel - URL available after deployment]

## Overview

This prototype demonstrates Luron AI's voice receptionist system designed specifically for hotels and service-based businesses. The system showcases how AI can handle customer calls 24/7 in multiple languages, automatically book rooms, and seamlessly transfer complex requests to human staff when needed.

## Features Implemented

### 🎯 Core User Journey (From PRD)
Based on the PRD's personas (Sarah Martinez - Hotel Manager & Luis Fernández - Receptionist), this prototype implements:

1. **AI-Powered Call Handling**
   - Multilingual support (Spanish, English, French, German)
   - Automatic call routing and intent recognition
   - Real-time call simulation with realistic scenarios

2. **Hotel Booking System**
   - Automated room availability checking
   - Complete booking flow from inquiry to confirmation
   - Integration with hotel's room inventory

3. **Manager Dashboard (Sarah's View)**
   - Real-time performance metrics
   - Revenue tracking from AI bookings
   - Language analytics and customer satisfaction scores
   - AI agent performance monitoring

4. **Receptionist Interface (Luis's View)**
   - Live call monitoring
   - Transfer notifications for complex cases
   - Reduced workload visualization
   - Focus on in-person guest experience

### 🚀 Key Prototype Components

#### 1. Call Simulator
- **Purpose:** Demonstrates real AI interactions
- **Features:**
  - Random call scenarios in multiple languages
  - Real-time conversation display
  - Call duration tracking
  - Transfer to human option

#### 2. Dashboard Analytics
- **Metrics Tracked:**
  - Total calls handled: 247
  - Answer rate: 94.8%
  - AI-generated bookings: 89
  - Revenue generated: €45,670
  - Customer satisfaction: 4.7/5

#### 3. Booking Management
- **Room Types:** Standard, Deluxe, Family rooms
- **Booking Sources:** AI Voice, Manual, Online
- **Status Tracking:** Confirmed, Pending, Cancelled
- **Special Requests:** Handled automatically by AI

#### 4. Multi-language Support
- Primary languages: Spanish, English, French, German
- Real-time language detection
- Culturally appropriate responses

## Technology Stack

- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** TailwindCSS
- **State Management:** Zustand
- **Icons:** Lucide React
- **Deployment:** Vercel (planned)

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd luron-prototype
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## How to Use the Prototype

### 1. Getting Started
- The application opens to the Dashboard showing hotel performance metrics
- Use the sidebar navigation to explore different sections

### 2. Simulating Calls
- Click "Simulate Call" button in the sidebar
- Watch the AI handle different customer scenarios:
  - Room booking inquiries
  - General information requests
  - Multilingual conversations
- Observe real-time metrics updates

### 3. Exploring Features

#### Dashboard (Manager View - Sarah)
- View overall AI performance
- Monitor revenue generation
- Track customer satisfaction
- Analyze language usage patterns

#### Live Calls (Receptionist View - Luis)
- See active and recent calls
- Monitor AI success rate
- Handle transfer requests
- Focus on in-person guests

#### Bookings
- Review AI-generated reservations
- Manage pending confirmations
- Check room availability
- Handle special requests

#### Settings
- Configure AI agents
- Manage language support
- Review security settings
- Check system integrations

## Prototype Limitations & Future Enhancements

### Current Limitations
- **Simulated Data:** Uses mock data for demonstration
- **No Real Voice:** Visual representation of voice interactions
- **No Backend:** All data is client-side only
- **No Real Integrations:** Mock hotel management system

### Production Roadmap
- Voice recognition and synthesis
- Real hotel PMS integration
- Phone system connectivity
- Customer database synchronization
- HIPAA/GDPR compliance features
- Multi-tenant architecture

## Business Impact (From PRD)

This prototype demonstrates the business value outlined in the PRD:

### For Hotel Managers (Sarah)
- **Cost Reduction:** Fewer missed calls, reduced staff overtime
- **Revenue Growth:** 24/7 booking availability, multilingual support
- **Operational Efficiency:** Real-time analytics, automated reporting

### For Receptionists (Luis)
- **Workload Relief:** AI handles routine inquiries
- **Guest Focus:** More time for in-person service
- **Stress Reduction:** No more juggling multiple calls

### For Guests
- **Better Service:** Instant response in their language
- **24/7 Availability:** Book anytime, anywhere
- **Consistent Experience:** Professional service always

## Development Notes

### Key Design Decisions
1. **User-Centric Design:** Built around actual personas from PRD
2. **Realistic Data:** Hotel-specific scenarios and metrics
3. **Multilingual First:** Designed for international hotel needs
4. **Transfer Logic:** Clear escalation paths for human intervention

### Code Structure
```
src/
├── components/           # React components
│   ├── ui/              # Reusable UI components
│   ├── Dashboard.tsx    # Manager analytics view
│   ├── LiveCalls.tsx    # Receptionist monitoring
│   ├── Bookings.tsx     # Reservation management
│   └── CallSimulator.tsx # AI interaction demo
├── store.ts             # Application state
├── types.ts             # TypeScript definitions
└── App.tsx             # Main application
```

## Assignment Requirements Met

✅ **Complete User Journey:** Implements Sarah and Luis personas from PRD  
✅ **Realistic Flow:** Hotel booking and call handling process  
✅ **Synthetic Data:** Comprehensive mock hotel data  
✅ **Web Application:** Runs in browser  
✅ **Deployment Ready:** Configured for Vercel/Netlify  
✅ **Professional UI:** Modern, responsive design  

## Contact

For questions about this prototype or Luron AI:
- **Developer:** Sems Polat
- **Email:** [your-email]
- **LinkedIn:** [your-linkedin]

---

*This prototype was developed as part of CS1060 - Software Engineering with Generative AI, Fall 2025*