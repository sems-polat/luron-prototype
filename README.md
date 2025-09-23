# Luron AI - Voice Receptionist Prototype

**Name:** Sems Polat  
**GitHub Username:** semspolat  
**PRD Link:** [CS1060 Luron AI PRD](https://drive.google.com/file/d/1ZrOpK6xtUMLk_a5WjPw9bfX8PNlBLPeZ/view?usp=sharing)  
**Deployed URL:** [(https://luron-prototype.vercel.app/)]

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

#### 1. **Persona Switcher** (NEW!)
- **Toggle between user roles:** Sarah (Manager) vs Luis (Receptionist)
- **Different interfaces:** Tailored to each persona's needs
- **Role-based permissions:** Demonstrates access control

#### 2. **Interactive Call Simulator**
- **Real-time conversation display:** Customer + AI responses
- **Multilingual scenarios:** French, German, English calls
- **Dynamic outcomes:** Successful bookings vs transfers
- **Live notifications:** Real-time updates during calls

#### 3. **Dynamic Booking System**
- **AI-generated bookings:** Created automatically from successful calls
- **Real-time updates:** New bookings appear in the system
- **Revenue tracking:** Live calculation of AI-generated revenue
- **Booking sources:** Visual distinction between AI vs manual bookings

#### 4. **Live Monitoring Dashboard**
- **For Sarah (Manager):** Revenue metrics, AI performance, customer satisfaction
- **For Luis (Receptionist):** Call monitoring, transfer alerts, workload reduction
- **Real-time notifications:** Call started, booking created, transfer needed

#### 5. **Complete User Journey**
- **End-to-end flow:** Call simulation → AI conversation → Booking creation → Dashboard update
- **Transfer handling:** Shows when human intervention is needed
- **Performance analytics:** Demonstrates business value for both personas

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

### 1. **Getting Started**
- The application opens to Sarah's (Manager) Dashboard
- **Switch personas** using the toggle in the header: "👩‍💼 Sarah (Manager)" ↔ "👨‍💼 Luis (Receptionist)"
- Use the sidebar navigation to explore different sections

### 2. **Interactive Call Simulation**
- Click "Simulate Call" button in the sidebar
- Watch the **real-time conversation** unfold:
  - Customer speaks in their language (French, German, English)
  - AI responds appropriately in the same language
  - Call either completes as booking or transfers to human
- **Live notifications** appear showing call progress
- **Bookings automatically created** for successful calls

### 3. **Persona-Specific Features**

#### 👩‍💼 **Sarah's Manager Dashboard**
- **Real-time metrics:** Total calls, revenue, AI performance
- **Live call monitoring:** See active conversations as they happen
- **Dynamic booking updates:** New reservations appear automatically
- **Performance analytics:** ROI tracking and success rates

#### 👨‍💼 **Luis's Receptionist Interface**  
- **Call monitoring:** Watch AI handle calls with minimal intervention needed
- **Transfer alerts:** Get notified when human help is required
- **Workload relief:** See 85% time savings from AI automation
- **Activity feed:** Track all AI interactions and outcomes

### 4. **Complete User Journey Demonstration**
1. **Start call simulation** (any persona)
2. **Watch real-time conversation** in multiple languages
3. **See booking created** automatically for successful calls
4. **Check dashboard updates** with new metrics
5. **Switch between personas** to see different perspectives
6. **Monitor transfer scenarios** when AI needs human help

### 5. **Assignment Features**
- **Settings page** contains assignment overview and persona explanations
- **Role-based interfaces** demonstrate different user needs
- **Real-time state management** shows dynamic prototype behavior
- **Complete workflow** from call to booking to analytics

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
