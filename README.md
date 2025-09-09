# 🎌 Kieu Ru Ta - Online Multiplayer Game

A real-time multiplayer version of the traditional Vietnamese poetry card game, built with Node.js, Express, and Socket.IO.

## 🚀 Quick Start

### Local Development

1. **Install Node.js** (version 18 or higher)
2. **Install dependencies:**
   ```bash
   cd /Users/hungbui/Websites/KieuRuTa
   npm install
   ```
3. **Start the server:**
   ```bash
   npm run dev
   ```
4. **Open your browser:**
   - Go to `http://localhost:3000`
   - Create a room or join with a room code
   - Share the invite link with friends!

### Production Deployment

#### Option 1: Render (Recommended - Free)
1. Push your code to GitHub
2. Connect your GitHub repo to [Render](https://render.com)
3. Deploy as a "Web Service"
4. Get your live URL instantly!

#### Option 2: Railway
1. Connect GitHub to [Railway](https://railway.app)
2. Deploy with one click
3. Get automatic HTTPS and custom domain

#### Option 3: Fly.io
1. Install Fly CLI: `npm install -g @fly/flyctl`
2. Run: `fly launch`
3. Deploy: `fly deploy`

## 🎮 How to Play

### Game Rules
- **2 players** compete to match Vietnamese poetry verses
- **Reader's deck**: 30 cards with both 6-line and 8-line verses
- **Player's deck**: 30 cards with only 8-line verses
- **Distribution**: 10 cards per player, 10 "dead" cards
- **Objective**: Be the first to eliminate all your cards!

### Online Features
- **Real-time multiplayer** across any devices
- **Room-based system** with unique codes
- **Invite links** for easy sharing
- **Vietnamese text-to-speech** for verse reading
- **Sound effects** and animations
- **Mobile responsive** design

## 🛠️ Technical Stack

- **Backend**: Node.js + Express + Socket.IO
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Real-time**: WebSocket connections
- **Audio**: Web Speech API + Web Audio API
- **Styling**: CSS Grid/Flexbox with animations

## 📁 Project Structure

```
KieuRuTa/
├── server.js              # Express + Socket.IO server
├── package.json           # Dependencies and scripts
├── public/
│   └── index.html         # Main game interface
├── kieu_ru_ta_game.html   # Legacy single-player version
└── README.md              # This file
```

## 🔧 Development

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with auto-restart

### Environment Variables
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## 🌐 Deployment URLs

Once deployed, your game will be available at:
- **Render**: `https://your-app-name.onrender.com`
- **Railway**: `https://your-app-name.railway.app`
- **Fly.io**: `https://your-app-name.fly.dev`

## 🎯 Features

### ✅ Implemented
- Real-time room creation and joining
- Cross-device multiplayer support
- Vietnamese poetry integration (30 verses)
- Audio system with TTS and sound effects
- Mobile-responsive design
- Game state synchronization
- Invite link sharing

### 🔄 Room Management
- Unique 6-character room codes
- Automatic room cleanup
- Player disconnection handling
- Real-time player list updates

### 🎵 Audio Features
- Vietnamese text-to-speech for verses
- Success/error sound effects
- Drum roll for winner announcement
- Audio toggle controls

## 🐛 Troubleshooting

### Common Issues
1. **"Room not found" error**: Make sure both players are using the same server
2. **Audio not working**: Check browser permissions for microphone/speakers
3. **Connection issues**: Verify both players have stable internet

### Browser Compatibility
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support

## 📱 Mobile Support

The game is fully responsive and works on:
- iOS Safari
- Android Chrome
- Mobile browsers
- Tablets and phones

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Enjoy Playing!

Share the game with friends and enjoy the beautiful Vietnamese poetry tradition in a modern online format!
