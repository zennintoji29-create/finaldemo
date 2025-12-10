🌿 AgroSense - Smart Irrigation System

Built with ❤️ and innovation by Team Inovatrix

AgroSense is a modern, IoT-inspired smart irrigation dashboard that simulates real-time soil moisture monitoring and provides intelligent irrigation recommendations for sustainable farming.

🌟 Features
Core Functionality

Real-time Moisture Monitoring – Live soil moisture readings updated every 3 seconds

Smart Irrigation Advisory – Intelligent recommendations based on moisture levels

Interactive Charts – Beautiful visualization of moisture trends over time

Weather Simulation – Simulate rain and dry spell conditions

Irrigation Logic
Moisture Level	Status	Recommendation
< 30%	🚨 Low	Irrigate for 20–30 minutes
30% – 55%	🌿 Optimal	No irrigation needed
> 55%	💧 Too Wet	Stop irrigation immediately
UI/UX Features

🎨 Beautiful green, nature-inspired theme

✨ Smooth animations and transitions

📱 Fully responsive design

🌙 Dark mode support ready

📸 Screenshots
Dashboard	Moisture Card	Status Indicators
[Screenshot]	[Screenshot]	[Screenshot]
🛠 Tech Stack

Frontend: React 18 + TypeScript

Build Tool: Vite

Styling: TailwindCSS

Charts: Recharts

UI Components: shadcn/ui

Icons: Lucide React

🚀 Quick Start
Prerequisites

Node.js 18+

npm or yarn

Installation
# Clone the repository
git clone https://github.com/zennintoji29-create/agrosense-smart-irrigation.git

# Navigate to project directory
cd agrosense-smart-irrigation

# Install dependencies
npm install

# Start development server
npm run dev

Environment Variables (Optional)

Create a .env file in the root directory:

# Weather API (optional)
VITE_WEATHER_API_KEY=your_api_key_here

# Backend Configuration (optional)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

📁 Project Structure
src/
├── components/             # React components
│   ├── ui/                 # shadcn/ui components
│   ├── Dashboard.tsx       # Main dashboard component
│   ├── Hero.tsx            # Hero section
│   ├── MoistureCard.tsx
│   ├── MoistureChart.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ...
├── simulation/             # Moisture simulation logic
│   └── moistureSimulator.ts
├── pages/                  # Page components
│   └── Index.tsx
├── lib/                    # Utility functions
└── styles/                 # Global styles

🌐 Deployment
Vercel (Recommended)

Push your code to GitHub

Import project in Vercel

Configure environment variables (if any)

Deploy!

Firebase Hosting
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase
firebase init hosting

# Build the project
npm run build

# Deploy
firebase deploy

🔧 Configuration
Customizing the Theme

Edit src/index.css:

:root {
  --primary: 122 39% 49%;      /* Main green */
  --secondary: 123 46% 33%;    /* Deep green */
  --accent: 122 38% 74%;       /* Soft green */
  --background: 102 28% 96%;   /* Light neutral */
}

Adjusting Simulation Parameters

Edit src/components/Dashboard.tsx:

const UPDATE_INTERVAL = 3000;      // Reading frequency (ms)
const SIMULATION_DURATION = 5000;  // Weather effect duration (ms)
const MAX_DATA_POINTS = 20;        // Chart history length

🗺 Roadmap
Phase 1 (Current)

 Real-time moisture simulation

 Smart irrigation recommendations

 Interactive dashboard

 Weather simulation controls

Phase 2 (Planned)

 Real weather API integration

 Multiple sensor support

 User authentication

 Historical data storage

Phase 3 (Future)

 Mobile app (React Native)

 Hardware IoT integration

 AI-powered predictions

 Multi-field management

👥 Team Inovatrix
Role	Member	Links
Project Lead	Subhansu Satyapragnya	🔗 LinkedIn
 • 📧 zennintoji29@gmail.com

Frontend Developer	[Name]	
UI/UX Designer	[Name]	
IoT Specialist	[Name]	
📞 Support

📧 Email: zennintoji29@gmail.com

🐛 Issues: https://github.com/zennintoji29-create/agrosense-smart-irrigation/issues

💬 Discussions: https://github.com/zennintoji29-create/agrosense-smart-irrigation/discussions

🔗 LinkedIn: https://www.linkedin.com/in/subhansu0969

🐙 GitHub Repository: https://github.com/zennintoji29-create/agrosense-smart-irrigation

📄 License

MIT License – feel free to use this project for learning and development!

<p align="center"> <strong>AgroSense</strong> – Cultivating Smarter, Growing Sustainably 🌱 </p>