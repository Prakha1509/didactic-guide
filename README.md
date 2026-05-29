# Gully Test - Premium Cricket Scoring App

🏏 **Gully Test** is a modern mobile cricket scoring application designed for gully cricket enthusiasts. Experience a unique Test cricket format with premium dark mode UI and professional scoring capabilities.

## 🏏 App Concept

Gully Test is inspired by traditional Test cricket but optimized for local gully cricket matches:
- **One day match** with multiple innings
- **16 overs per innings**
- **2 innings per team** (4 innings total)
- **Winner decided by total combined runs**

## 🎨 Design Theme

- **Premium Dark Mode**: Full dark UI with black and dark gray backgrounds
- **Color Palette**: Orange and electric blue highlights
- **Modern Sports Design**: Glassmorphism cards, neon glow buttons
- **Smooth Animations**: Fast, minimal UI with fluid transitions
- **Mobile First**: Responsive design optimized for mobile devices

## 📋 Main Features

### Core Scoring
- ✅ Match setup with team and player management
- ✅ Live scoreboard with real-time updates
- ✅ Ball-by-ball scoring system
- ✅ Innings management (4 innings support)
- ✅ Batter and bowler statistics
- ✅ Extras tracking (wides)
- ✅ Wicket management

### Match Intelligence
- ✅ Automatic lead/trail calculation
- ✅ Match result generation
- ✅ Winning team determination
- ✅ Match summary reports

### Leaderboards
- ✅ **Orange Cap**: Highest run scorers
- ✅ **Purple Cap**: Highest wicket takers

## 🛠 Tech Stack

### Frontend
- **React Native** - Cross-platform mobile development
- **Expo** - Development and deployment
- **React Navigation** - Navigation flow
- **React Native Reanimated** - Smooth animations
- **TypeScript** - Type safety

### Backend
- **Firebase Firestore** - Real-time database
- **Firebase Authentication** - User management
- **Firebase Storage** - Media storage
- **Firebase Offline Persistence** - Offline support

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Expo CLI
- Firebase account

### Installation

```bash
# Clone the repository
git clone https://github.com/Prakha1509/didactic-guide.git
cd didactic-guide

# Install dependencies
npm install

# Configure Firebase
# Copy .env.example to .env.local and add your credentials

# Start the development server
npm start

# Run on iOS (Mac only)
npm run ios

# Run on Android
npm run android
```

## 📱 Core Screens

1. **Home Screen** - Dashboard with quick actions
2. **Match Setup** - Team configuration and player entry
3. **Live Scoring** - Real-time ball-by-ball scoring
4. **Leaderboards** - Orange Cap & Purple Cap rankings
5. **Match History** - Previous matches and results

## 🎨 Design System

### Color Palette
- **Background**: #0a0a0a (Pure Black)
- **Surface**: #1a1a1a (Dark Gray)
- **Primary**: #ff8c00 (Orange)
- **Secondary**: #00d4ff (Electric Blue)
- **Success**: #4ade80 (Green)
- **Danger**: #ff4444 (Red)

## 📊 Database Schema

Firestore Collections:
- `matches` - Match information
- `innings` - Innings data
- `teams` - Team details
- `players` - Player profiles
- `scorecards` - Batter/Bowler stats
- `orange_cap` - Run scorers leaderboard
- `purple_cap` - Wicket takers leaderboard

## 🔄 Match Logic

### Innings Flow
1. **1st Innings**: Team A bats
2. **2nd Innings**: Team B bats
3. **3rd Innings**: Team A bats again
4. **4th Innings**: Team B chases target

### Winner Determination
- Compare total combined runs from both innings
- Higher total wins
- If tied, wickets remaining as tiebreaker

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please fork and create a feature branch.

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Made with ❤️ for gully cricket lovers**