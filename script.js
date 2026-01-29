// ============================================
// URBAN ROUTE OPTIMIZATION SYSTEM
// ============================================
// Real-time path planning using:
// - Leaflet.js for interactive maps
// - OpenStreetMap for map tiles
// - OSRM API for actual route calculation
// - No fake data - all routes are real!
// ============================================

// ============================================
// UTILITY FUNCTIONS
// ============================================
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ============================================
// HERO ANIMATION MODULE (decorative)
// ============================================
const HeroAnimation = (() => {
    let canvas, ctx, particles = [], animationId;
    const PARTICLE_COUNT = 50;
    const CONNECTION_DISTANCE = 100;

    class Particle {
        constructor(w, h) {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.size = Math.random() * 3 + 1;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update(w, h) {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > w) this.vx *= -1;
            if (this.y < 0 || this.y > h) this.vy *= -1;
        }
        draw(ctx) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 255, 136, ${this.opacity})`;
            ctx.fill();
        }
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[j].x - particles[i].x;
                const dy = particles[j].y - particles[i].y;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < CONNECTION_DISTANCE) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 212, 255, ${0.3 * (1 - d / CONNECTION_DISTANCE)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(10, 14, 23, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(canvas.width, canvas.height); p.draw(ctx); });
        drawConnections();
        if (!prefersReducedMotion()) animationId = requestAnimationFrame(animate);
    }

    function init(el) {
        canvas = el;
        ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = 400;
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle(canvas.width, canvas.height));
        if (!prefersReducedMotion()) animate();
        else { particles.forEach(p => p.draw(ctx)); drawConnections(); }
    }

    return { init, cleanup: () => { if (animationId) cancelAnimationFrame(animationId); } };
})();

// ============================================
// SLIME VISUALIZATION MODULE (static demo)
// ============================================
const SlimeVisualization = (() => {
    function draw(el) {
        const ctx = el.getContext('2d');
        const width = el.width = 500;
        const height = el.height = 400;

        ctx.fillStyle = '#0a0e17';
        ctx.fillRect(0, 0, width, height);

        // Draw simple network visualization
        const nodes = [
            { x: 80, y: 80 }, { x: 420, y: 80 }, { x: 250, y: 200 },
            { x: 80, y: 320 }, { x: 420, y: 320 }
        ];

        const connections = [
            [0, 2], [1, 2], [2, 3], [2, 4], [0, 1], [1, 4], [0, 3]
        ];

        // Draw connections
        ctx.strokeStyle = 'rgba(255, 200, 100, 0.6)';
        ctx.lineWidth = 3;
        connections.forEach(([i, j]) => {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
        });

        // Draw nodes
        nodes.forEach(node => {
            ctx.beginPath();
            ctx.arc(node.x, node.y, 15, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 255, 136, 0.3)';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);
            ctx.fillStyle = '#00ff88';
            ctx.fill();
        });
    }

    return { init: draw };
})();

// ============================================
// TOKYO COMPARISON MODULE
// ============================================
const TokyoComparison = (() => {
    function draw(el) {
        const ctx = el.getContext('2d');
        ctx.fillStyle = '#0a0e17';
        ctx.fillRect(0, 0, el.width, el.height);

        const cities = [
            { x: 100, y: 100, name: 'Shinjuku' },
            { x: 400, y: 80, name: 'Ikebukuro' },
            { x: 250, y: 200, name: 'Tokyo' },
            { x: 150, y: 320, name: 'Shibuya' },
            { x: 380, y: 300, name: 'Ueno' }
        ];

        const connections = [[0, 2], [1, 2], [2, 3], [2, 4], [0, 1], [3, 4]];

        ctx.strokeStyle = 'rgba(0, 255, 136, 0.6)';
        ctx.lineWidth = 3;
        connections.forEach(([i, j]) => {
            ctx.beginPath();
            ctx.moveTo(cities[i].x, cities[i].y);
            ctx.lineTo(cities[j].x, cities[j].y);
            ctx.stroke();
        });

        cities.forEach(city => {
            ctx.beginPath();
            ctx.arc(city.x, city.y, 15, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 255, 136, 0.3)';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(city.x, city.y, 10, 0, Math.PI * 2);
            ctx.fillStyle = '#00ff88';
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.font = '12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(city.name, city.x, city.y + 30);
        });

        ctx.fillStyle = '#fff';
        ctx.font = '14px Inter';
        ctx.textAlign = 'left';
        ctx.fillText('Slime Mold Network ≈ Tokyo Railway', 20, 380);
    }
    return { draw };
})();

// ============================================
// URBAN ROUTE OPTIMIZATION MODULE
// ============================================
// Uses REAL geographic data and routing APIs
// - Leaflet for interactive maps
// - OpenStreetMap tiles
// - OSRM for actual route calculation
// ============================================
const UrbanRouteOptimization = (() => {
    let map;
    let routeLayers = [];
    let markers = [];
    let selectedLocations = new Set();

    // City configurations with real coordinates
    const CITIES = {
        tokyo: {
            name: 'Tokyo, Japan',
            center: [35.6762, 139.6503],
            zoom: 11,
            locations: [
                { name: 'Tokyo Station', lat: 35.6812, lng: 139.7671 },
                { name: 'Shinjuku Station', lat: 35.6896, lng: 139.7006 },
                { name: 'Shibuya Station', lat: 35.6580, lng: 139.7016 },
                { name: 'Ikebukuro Station', lat: 35.7295, lng: 139.7109 },
                { name: 'Ueno Station', lat: 35.7137, lng: 139.7774 },
                { name: 'Shinagawa Station', lat: 35.6284, lng: 139.7387 }
            ]
        },
        newyork: {
            name: 'New York, USA',
            center: [40.7128, -74.0060],
            zoom: 11,
            locations: [
                { name: 'Times Square', lat: 40.7580, lng: -73.9855 },
                { name: 'Central Park', lat: 40.7829, lng: -73.9654 },
                { name: 'Statue of Liberty', lat: 40.6892, lng: -74.0445 },
                { name: 'Brooklyn Bridge', lat: 40.7061, lng: -73.9969 },
                { name: 'Empire State Building', lat: 40.7484, lng: -73.9857 },
                { name: 'World Trade Center', lat: 40.7127, lng: -74.0134 }
            ]
        },
        london: {
            name: 'London, UK',
            center: [51.5074, -0.1278],
            zoom: 11,
            locations: [
                { name: 'Big Ben', lat: 51.5007, lng: -0.1246 },
                { name: 'Tower Bridge', lat: 51.5055, lng: -0.0754 },
                { name: 'British Museum', lat: 51.5194, lng: -0.1270 },
                { name: 'London Eye', lat: 51.5033, lng: -0.1195 },
                { name: 'Buckingham Palace', lat: 51.5014, lng: -0.1419 },
                { name: 'St Paul\'s Cathedral', lat: 51.5138, lng: -0.0984 }
            ]
        }
    };

    let currentCity = 'tokyo';

    /**
     * Initialize the map
     */
    function initMap() {
        // Check if Leaflet is loaded
        if (typeof L === 'undefined') {
            console.error('❌ Leaflet.js not loaded! Check if the Leaflet script is included in HTML.');
            alert('Map library not loaded. Please refresh the page.');
            return;
        }

        // Check if map container exists
        const mapContainer = document.getElementById('urbanMap');
        if (!mapContainer) {
            console.error('❌ Map container #urbanMap not found in HTML!');
            return;
        }

        const config = CITIES[currentCity];
        console.log(`🗺️ Initializing map for ${config.name}...`);

        try {
            // Create Leaflet map
            map = L.map('urbanMap').setView(config.center, config.zoom);

            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 19
            }).addTo(map);

            // Add location markers
            addLocationMarkers();
            updateLocationList();

            console.log('✅ Map initialized successfully!');
        } catch (error) {
            console.error('❌ Error initializing map:', error);
            alert('Failed to initialize map: ' + error.message);
        }
    }

    /**
     * Add markers for all locations in current city
     */
    function addLocationMarkers() {
        clearMarkers();
        const config = CITIES[currentCity];

        config.locations.forEach((loc, idx) => {
            const marker = L.marker([loc.lat, loc.lng], {
                title: loc.name,
                icon: L.divIcon({
                    className: 'location-marker',
                    html: `<div class="marker-pin" style="background: ${selectedLocations.has(idx) ? '#00ff88' : '#4a9eff'};">
                           <span>${idx + 1}</span></div>`,
                    iconSize: [30, 30]
                })
            }).addTo(map);

            marker.bindPopup(`<b>${loc.name}</b><br>Click to toggle selection`);
            marker.on('click', () => toggleLocation(idx));
            markers.push(marker);
        });
    }

    /**
     * Update location list UI
     */
    function updateLocationList() {
        const config = CITIES[currentCity];
        const listEl = document.getElementById('locationList');
        listEl.innerHTML = '';

        config.locations.forEach((loc, idx) => {
            const chip = document.createElement('button');
            chip.className = `location-chip ${selectedLocations.has(idx) ? 'selected' : ''}`;
            chip.textContent = loc.name;
            chip.onclick = () => toggleLocation(idx);
            listEl.appendChild(chip);
        });

        document.getElementById('locationCount').textContent = selectedLocations.size;
    }

    /**
     * Toggle location selection
     */
    function toggleLocation(idx) {
        if (selectedLocations.has(idx)) {
            selectedLocations.delete(idx);
        } else {
            selectedLocations.add(idx);
        }
        addLocationMarkers();
        updateLocationList();
    }

    /**
     * Calculate optimum route using OSRM API
     */
    async function calculateRoute() {
        if (selectedLocations.size < 2) {
            alert('Please select at least 2 locations');
            return;
        }

        showLoading(true);
        clearRoutes();

        try {
            const config = CITIES[currentCity];
            const selectedLocs = Array.from(selectedLocations).map(idx => config.locations[idx]);
            const routeType = document.getElementById('routeType').value;

            // Get route profile based on type
            const profile = routeType === 'foot' ? 'foot' : 'car';

            // Build coordinate string for OSRM
            const coords = selectedLocs.map(loc => `${loc.lng},${loc.lat}`).join(';');

            // Call OSRM API for route calculation
            const url = `https://router.project-osrm.org/route/v1/${profile}/${coords}?overview=full&geometries=geojson`;

            const response = await fetch(url);
            const data = await response.json();

            if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
                const route = data.routes[0];

                // Draw route on map
                const routeLine = L.geoJSON(route.geometry, {
                    style: {
                        color: '#00ff88',
                        weight: 5,
                        opacity: 0.8
                    }
                }).addTo(map);
                routeLayers.push(routeLine);

                // Fit map to route bounds
                map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });

                // Update statistics
                const distance = (route.distance / 1000).toFixed(2); // km
                const duration = Math.round(route.duration / 60); // minutes

                document.getElementById('totalDistance').textContent = `${distance} km`;
                document.getElementById('totalTime').textContent = `${duration} min`;
                document.getElementById('locationCount').textContent = selectedLocations.size;

                console.log('Route calculated:', {
                    distance: `${distance} km`,
                    duration: `${duration} min`,
                    locations: selectedLocs.map(l => l.name)
                });
            } else {
                alert('Could not calculate route. Please try different locations.');
            }
        } catch (error) {
            console.error('Routing error:', error);
            alert('Error calculating route. Please check your internet connection.');
        } finally {
            showLoading(false);
        }
    }

    /**
     * Clear all routes from map
     */
    function clearRoutes() {
        routeLayers.forEach(layer => map.removeLayer(layer));
        routeLayers = [];
        document.getElementById('totalDistance').textContent = '-';
        document.getElementById('totalTime').textContent = '-';
    }

    /**
     * Clear all markers
     */
    function clearMarkers() {
        markers.forEach(marker => map.removeLayer(marker));
        markers = [];
    }

    /**
     * Show/hide loading indicator
     */
    function showLoading(show) {
        document.getElementById('loadingIndicator').style.display = show ? 'block' : 'none';
    }

    /**
     * Change city
     */
    function changeCity(cityKey) {
        currentCity = cityKey;
        selectedLocations.clear();

        const config = CITIES[currentCity];
        map.setView(config.center, config.zoom);

        clearRoutes();
        addLocationMarkers();
        updateLocationList();
    }

    /**
     * Initialize module
     */
    function init() {
        if (!document.getElementById('urbanMap')) {
            console.error('Map container not found');
            return;
        }

        initMap();

        // Event listeners
        document.getElementById('calculateRouteBtn').addEventListener('click', calculateRoute);
        document.getElementById('clearMapBtn').addEventListener('click', () => {
            clearRoutes();
            selectedLocations.clear();
            addLocationMarkers();
            updateLocationList();
        });
        document.getElementById('citySelect').addEventListener('change', (e) => {
            changeCity(e.target.value);
        });

        // Select first 3 locations by default
        selectedLocations.add(0);
        selectedLocations.add(1);
        selectedLocations.add(2);
        addLocationMarkers();
        updateLocationList();

        console.log('Urban Route Optimization initialized');
        console.log('Using real OSRM routing API for actual path calculation');
    }

    return { init };
})();

// ============================================
// NAVIGATION MODULE
// ============================================
const Navigation = (() => {
    function init() {
        const toggle = document.getElementById('navToggle');
        const menu = document.querySelector('.nav-menu');

        if (!toggle || !menu) return;

        toggle.addEventListener('click', () => {
            const active = menu.classList.toggle('active');
            toggle.setAttribute('aria-expanded', active);
        });

        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }
    return { init };
})();

// ============================================
// SCROLL ANIMATIONS MODULE
// ============================================
const ScrollAnimations = (() => {
    function init() {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('fade-in');
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.section').forEach(s => observer.observe(s));
        document.querySelectorAll('.feature-card, .concept-card, .app-card, .space-card, .future-card').forEach(c => {
            c.style.opacity = '0';
            observer.observe(c);
        });

        if (!prefersReducedMotion()) {
            window.addEventListener('scroll', () => {
                const y = window.pageYOffset;
                document.querySelectorAll('.hero-visual').forEach(el => {
                    el.style.transform = `translateY(${y * 0.3}px)`;
                });
            });
        }
    }
    return { init };
})();

// ============================================
// MAIN INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing Urban Route Optimization System...');

    Navigation.init();
    ScrollAnimations.init();

    const heroCanvas = document.getElementById('heroCanvas');
    if (heroCanvas) HeroAnimation.init(heroCanvas);

    const slimeCanvas = document.getElementById('slimeCanvas');
    if (slimeCanvas) SlimeVisualization.init(slimeCanvas);

    const tokyoCanvas = document.getElementById('tokyoCanvas');
    if (tokyoCanvas) TokyoComparison.draw(tokyoCanvas);

    // Initialize Urban Route Optimization (main feature)
    UrbanRouteOptimization.init();

    document.querySelectorAll('.feature-card, .concept-card, .app-card, .space-card, .future-card').forEach(c => {
        c.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        c.style.transform = 'translateY(20px)';
    });

    console.log('✅ System ready - using REAL routing data from OSRM API');
});
