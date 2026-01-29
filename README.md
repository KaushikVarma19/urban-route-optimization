# Urban Route Optimization System

🗺️ **Real-time path planning using actual geographic data and routing APIs**

A web application that visualizes optimum routes in urban environments using real map data - transformed from a biological slime mold simulation to a practical urban planning tool.

## 🚀 Features

- **Interactive Maps** - Powered by Leaflet.js with OpenStreetMap tiles
- **Real Route Calculation** - Uses OSRM API for actual optimum paths
- **Multi-City Support** - Tokyo, New York, and London with real locations
- **Live Routing** - Select locations and see real driving/walking routes
- **Real Metrics** - Actual distance (km) and time (minutes) calculations

## 🏙️ Supported Cities

### Tokyo, Japan 🗾
- Tokyo Station, Shinjuku, Shibuya, Ikebukuro, Ueno, Shinagawa

### New York, USA 🗽
- Times Square, Central Park, Statue of Liberty, Brooklyn Bridge, Empire State Building, World Trade Center

### London, UK 🇬🇧
- Big Ben, Tower Bridge, British Museum, London Eye, Buckingham Palace, St Paul's Cathedral

## 🛠️ Technologies

- **Leaflet.js 1.9.4** - Interactive mapping library
- **OpenStreetMap** - Free, open-source map tiles
- **OSRM API** - Open Source Routing Machine for real route calculation
- **Vanilla JavaScript** - No frameworks required
- **HTML5 & CSS3** - Modern web standards

## 📦 Installation

1. Clone this repository:
```bash
git clone https://github.com/YOUR_USERNAME/urban-route-optimization.git
cd urban-route-optimization
```

2. Start a local server:
```bash
npx http-server -p 8080
```

3. Open in browser:
```
http://localhost:8080
```

## 🎮 How to Use

1. **Select a City** - Choose Tokyo, New York, or London from the dropdown
2. **Pick Locations** - Click on location chips to select destinations (green = selected)
3. **Choose Route Type** - Select driving or walking mode
4. **Calculate Route** - Click "Calculate Optimum Route" button
5. **View Results** - See the real optimum path drawn on the map with actual metrics

## 🌐 API Information

This project uses **free, public APIs** with no authentication required:

- **OSRM Routing API** - `router.project-osrm.org`
  - Provides real route calculations
  - Returns actual distances and travel times
  - No API key needed for demo use

- **OpenStreetMap Tiles** - `tile.openstreetmap.org`
  - Free map rendering
  - Global coverage
  - Community-maintained

## 📂 Project Structure

```
urban-route-optimization/
├── index.html          # Main HTML file
├── style.css           # Styling and layout
├── script.js           # Urban routing logic
└── README.md          # This file
```

## 🎯 Key Features Explained

### Real Data - No Fake Routes!
All routes displayed are calculated using the OSRM API, which uses actual road network data from OpenStreetMap. The distances and times shown are genuine estimates based on real-world geography.

### Interactive Map Interface
Built with Leaflet.js, providing:
- Smooth pan and zoom
- Custom markers for locations
- Route visualization with adjustable styles
- Responsive design for all screen sizes

### Smart Route Optimization
When multiple locations are selected, the system calculates the optimum path considering:
- Actual road networks
- Distance minimization
- Real travel time estimates

## 🔧 Development

No build process required! This is a pure HTML/CSS/JavaScript application. Simply edit the files and refresh your browser.

### Modify Cities or Locations

Edit `script.js` and update the `CITIES` object:

```javascript
const CITIES = {
    tokyo: {
        name: 'Tokyo, Japan',
        center: [35.6762, 139.6503],
        zoom: 11,
        locations: [
            { name: 'Location Name', lat: 35.6812, lng: 139.7671 },
            // Add more locations...
        ]
    }
};
```

## 📜 License

MIT License - Feel free to use this for educational or commercial purposes.

## 🙏 Acknowledgments

- **OpenStreetMap** - Map data contributors
- **OSRM** - Open source routing engine
- **Leaflet** - Interactive mapping library

## 🐛 Known Issues

- OSRM public API may have rate limits for heavy usage
- Some remote locations may not have complete routing data

## 🚀 Future Enhancements

- [ ] Add more cities (Paris, Berlin, Singapore, etc.)
- [ ] Support for bicycle routing
- [ ] Multi-stop route optimization (TSP solver)
- [ ] Save favorite routes
- [ ] Export routes as GPX files
- [ ] Elevation profiles for routes

## 📧 Contact

Created as part of an urban planning optimization project. For questions or contributions, please open an issue!

---

**Note:** This application was originally a biological slime mold simulation demonstrating bio-inspired algorithms. It was transformed into a practical urban route optimization tool using real geographic data and APIs.
