// Advanced Starbucks AI Operations Dashboard
class StarbucksAIDashboard {
    constructor() {
        this.isStreaming = true;
        this.streamSpeed = 1;
        this.totalOrders = 1247;
        this.activeCustomers = 42;
        this.insightsGenerated = 12;
        this.ordersPerMinute = 8.4;
        this.avgWaitTime = 4.2;
        this.sentimentScore = 8.5;
        this.storeRevenue = 24850;
        this.map = null;
        this.markers = [];
        this.heatLayer = null;
        
        // Store layout data
        this.storeLayout = {
            customers: 42,
            waitTime: 4.2,
            occupancy: 78,
            accuracy: 92
        };
        
        // Trending products
        this.trendingProducts = [
            { name: "Iced Cardamom Latte", sales: 298, trend: "up", percentage: 24, margin: 45 },
            { name: "Caramel Macchiato", sales: 224, trend: "stable", percentage: 18, margin: 40 },
            { name: "Arabic Coffee", sales: 187, trend: "up", percentage: 15, margin: 55 },
            { name: "Cold Brew", sales: 149, trend: "down", percentage: 12, margin: 60 },
            { name: "Green Tea Latte", sales: 112, trend: "stable", percentage: 9, margin: 35 }
        ];
        
        // AI responses for chat
        this.aiResponses = {
            performance: "Store performance is above target today. Orders per minute at 8.4 (target: 7.0), with 92% order accuracy. Wait times are slightly elevated at 4.2 minutes. Revenue is trending 15% above daily projection.",
            trends: "Today's top trends: Iced Cardamom Latte leading with 24% of orders (+24% from yesterday), mobile orders at 68% penetration, and peak hours shifted to 5-7 PM due to mall events.",
            staffing: "Staff allocation is optimal except for cashier positions. Recommend adding 1 cashier from 4-6 PM to reduce wait times by 2.3 minutes. Current barista utilization is 84%.",
            inventory: "Inventory alerts: Oat milk critical (12 units left, 4.2 hours), caramel syrup warning (18 units, 8 hours). Recommend placing auto-order for oat milk immediately.",
            optimization: "Top optimization opportunities: 1) Add cashier during peak (high impact), 2) Rearrange pickup station (medium impact), 3) Promote high-margin seasonal drinks (revenue boost).",
            default: "I'm analyzing your Starbucks store data. Current metrics show strong performance with some optimization opportunities in staffing and inventory management."
        };
        
        this.init();
    }
    
    init() {
        this.startRealTimeStream();
        this.initializeUI();
        this.setupEventListeners();
        this.updateAllMetrics();
        this.generateProductList();
        this.startCustomerAnimation();
        setTimeout(() => {
            this.initializeMap();
        }, 500);
    }

    initializeMap() {
        // Initialize the map centered on Dubai
        this.map = L.map('dubaiMap').setView([25.2048, 55.2708], 12);
        
        // Add OpenStreetMap tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19,
        }).addTo(this.map);
        
        // Add Dubai Starbucks store locations
        this.addStoreLocations();
        
        // Add heatmap layer
        this.addHeatmapLayer();
        
        // Add map control event listeners
        this.setupMapControls();
        
        // Add filter event listeners
        this.setupFilterListeners();
    }
    
    addStoreLocations() {
        // Starbucks locations in Dubai with real coordinates
        const dubaiStores = [
            {
                id: 1,
                name: "Starbucks Dubai Mall",
                position: [25.1972, 55.2744],
                type: "mall",
                customers: 4200,
                revenue: 185000,
                waitTime: 4.8,
                status: "busy",
                address: "Dubai Mall, Financial Center Road",
                phone: "+971 4 434 2000"
            },
            {
                id: 2,
                name: "Starbucks Mall of the Emirates",
                position: [25.1193, 55.2044],
                type: "mall",
                customers: 3200,
                revenue: 142000,
                waitTime: 3.9,
                status: "moderate",
                address: "Mall of the Emirates, Sheikh Zayed Road",
                phone: "+971 4 409 9000"
            },
            {
                id: 3,
                name: "Starbucks Dubai Marina",
                position: [25.0764, 55.1385],
                type: "marina",
                customers: 2800,
                revenue: 125000,
                waitTime: 3.5,
                status: "moderate",
                address: "Dubai Marina Walk",
                phone: "+971 4 362 8000"
            },
            {
                id: 4,
                name: "Starbucks Downtown Dubai",
                position: [25.1978, 55.2793],
                type: "downtown",
                customers: 2500,
                revenue: 112000,
                waitTime: 3.2,
                status: "quiet",
                address: "Burj Khalifa District",
                phone: "+971 4 888 8888"
            },
            {
                id: 5,
                name: "Starbucks DXB Airport T3",
                position: [25.2528, 55.3644],
                type: "airport",
                customers: 3800,
                revenue: 168000,
                waitTime: 4.5,
                status: "busy",
                address: "Dubai International Airport, Terminal 3",
                phone: "+971 4 224 5555"
            },
            {
                id: 6,
                name: "Starbucks JBR The Walk",
                position: [25.0786, 55.1336],
                type: "marina",
                customers: 2100,
                revenue: 95000,
                waitTime: 2.9,
                status: "quiet",
                address: "Jumeirah Beach Residence",
                phone: "+971 4 368 6000"
            },
            {
                id: 7,
                name: "Starbucks City Walk",
                position: [25.2191, 55.2655],
                type: "downtown",
                customers: 1900,
                revenue: 88000,
                waitTime: 2.7,
                status: "quiet",
                address: "City Walk, Al Safa Street",
                phone: "+971 4 394 2000"
            },
            {
                id: 8,
                name: "Starbucks Ibn Battuta Mall",
                position: [25.0473, 55.1173],
                type: "mall",
                customers: 1800,
                revenue: 82000,
                waitTime: 2.6,
                status: "quiet",
                address: "Ibn Battuta Mall, Sheikh Zayed Road",
                phone: "+971 4 368 5000"
            }
        ];
        
        // Create custom icon
        const starbucksIcon = L.divIcon({
            html: `<div class="store-marker" style="
                width: 32px;
                height: 32px;
                background: linear-gradient(135deg, var(--primary), var(--accent));
                border-radius: 50%;
                border: 3px solid white;
                box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 14px;
            "><i class="fas fa-mug-hot"></i></div>`,
            className: 'custom-div-icon',
            iconSize: [32, 32],
            iconAnchor: [16, 32]
        });
        
        // Add markers for each store
        this.markers = dubaiStores.map(store => {
            const marker = L.marker(store.position, { 
                icon: starbucksIcon,
                title: store.name 
            });
            
            // Create popup content
            const popupContent = `
                <div class="store-popup">
                    <div class="popup-header">
                        <div class="popup-icon">
                            <i class="fas fa-mug-hot"></i>
                        </div>
                        <div class="popup-title">${store.name}</div>
                    </div>
                    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 10px;">
                        ${store.address}<br>
                        ${store.phone}
                    </p>
                    <div class="popup-metrics">
                        <div class="popup-metric">
                            <div class="metric-value">${store.customers.toLocaleString()}</div>
                            <div class="metric-label">Daily Customers</div>
                        </div>
                        <div class="popup-metric">
                            <div class="metric-value">AED ${store.revenue.toLocaleString()}</div>
                            <div class="metric-label">Daily Revenue</div>
                        </div>
                    </div>
                    <div class="popup-metrics">
                        <div class="popup-metric">
                            <div class="metric-value">${store.waitTime}min</div>
                            <div class="metric-label">Wait Time</div>
                        </div>
                        <div class="popup-metric">
                            <div class="metric-value">${store.type}</div>
                            <div class="metric-label">Location Type</div>
                        </div>
                    </div>
                    <div class="popup-status status-${store.status}">
                        ${store.status === 'busy' ? 'High Traffic' : 
                          store.status === 'moderate' ? 'Moderate Traffic' : 'Quiet Hours'}
                    </div>
                </div>
            `;
            
            marker.bindPopup(popupContent);
            marker.addTo(this.map);
            
            // Store additional data
            marker.storeData = store;
            
            return marker;
        });
        
        // Fit bounds to show all markers
        if (this.markers.length > 0) {
            const group = new L.featureGroup(this.markers);
            this.map.fitBounds(group.getBounds().pad(0.1));
        }
    }
    
    addHeatmapLayer() {
        // Generate heatmap data points around busy areas
        const heatData = [
            // Dubai Mall area - highest concentration
            [25.1972, 55.2744, 0.9],
            [25.1975, 55.2750, 0.8],
            [25.1968, 55.2738, 0.7],
            [25.1980, 55.2760, 0.6],
            
            // Mall of Emirates area
            [25.1193, 55.2044, 0.8],
            [25.1200, 55.2050, 0.7],
            [25.1185, 55.2038, 0.6],
            
            // Dubai Airport area
            [25.2528, 55.3644, 0.7],
            [25.2535, 55.3650, 0.6],
            [25.2520, 55.3638, 0.5],
            
            // Dubai Marina area
            [25.0764, 55.1385, 0.6],
            [25.0770, 55.1390, 0.5],
            [25.0758, 55.1380, 0.4],
            
            // Downtown Dubai area
            [25.1978, 55.2793, 0.5],
            [25.1985, 55.2800, 0.4],
            
            // JBR area
            [25.0786, 55.1336, 0.4],
            
            // City Walk area
            [25.2191, 55.2655, 0.3],
            
            // Ibn Battuta area
            [25.0473, 55.1173, 0.3]
        ];
        
        // Create heat layer
        this.heatLayer = L.heatLayer(heatData, {
            radius: 30,
            blur: 20,
            maxZoom: 17,
            gradient: {
                0.3: '#10b981',   // Green for low footfall
                0.5: '#f59e0b',   // Orange for medium
                0.8: '#ef4444'    // Red for high footfall
            },
            className: 'heatmap-layer'
        }).addTo(this.map);
    }
    
    setupMapControls() {
        document.querySelectorAll('.map-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.map-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                const layer = e.target.dataset.layer;
                this.switchMapLayer(layer);
            });
        });
    }
    
    switchMapLayer(layer) {
        // Remove existing layers
        if (this.heatLayer) {
            this.map.removeLayer(this.heatLayer);
        }
        
        // Hide all markers initially
        this.markers.forEach(marker => {
            this.map.removeLayer(marker);
        });
        
        switch(layer) {
            case 'footfall':
                // Show heatmap and all markers
                this.addHeatmapLayer();
                this.markers.forEach(marker => {
                    marker.addTo(this.map);
                });
                break;
                
            case 'revenue':
                // Color markers by revenue
                this.markers.forEach(marker => {
                    const store = marker.storeData;
                    let color;
                    
                    if (store.revenue > 150000) color = '#ef4444'; // High revenue
                    else if (store.revenue > 100000) color = '#f59e0b'; // Medium
                    else color = '#10b981'; // Low
                    
                    // Update marker color
                    marker.setIcon(L.divIcon({
                        html: `<div class="revenue-marker" style="
                            width: 28px;
                            height: 28px;
                            background: ${color};
                            border-radius: 50%;
                            border: 3px solid white;
                            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            color: white;
                            font-size: 12px;
                        "><i class="fas fa-money-bill-wave"></i></div>`,
                        className: 'custom-div-icon',
                        iconSize: [28, 28],
                        iconAnchor: [14, 28]
                    }));
                    
                    marker.addTo(this.map);
                });
                break;
                
            case 'stores':
                // Show only markers
                this.markers.forEach(marker => {
                    // Reset to original icon
                    marker.setIcon(L.divIcon({
                        html: `<div class="store-marker" style="
                            width: 32px;
                            height: 32px;
                            background: linear-gradient(135deg, var(--primary), var(--accent));
                            border-radius: 50%;
                            border: 3px solid white;
                            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            color: white;
                            font-size: 14px;
                        "><i class="fas fa-store"></i></div>`,
                        className: 'custom-div-icon',
                        iconSize: [32, 32],
                        iconAnchor: [16, 32]
                    }));
                    
                    marker.addTo(this.map);
                });
                break;
                
            case 'traffic':
                // Show traffic pattern
                this.addHeatmapLayer();
                // Add traffic flow lines
                this.addTrafficPatterns();
                break;
        }
    }
    
    addTrafficPatterns() {
        // Add some traffic flow lines (simulated)
        const trafficLines = [
            {
                from: [25.2528, 55.3644], // Airport
                to: [25.1972, 55.2744],   // Dubai Mall
                weight: 5
            },
            {
                from: [25.1193, 55.2044], // MOE
                to: [25.1972, 55.2744],   // Dubai Mall
                weight: 4
            },
            {
                from: [25.0764, 55.1385], // Marina
                to: [25.1972, 55.2744],   // Dubai Mall
                weight: 3
            }
        ];
        
        trafficLines.forEach(line => {
            L.polyline([line.from, line.to], {
                color: '#3b82f6',
                weight: line.weight,
                opacity: 0.6,
                dashArray: '10, 10'
            }).addTo(this.map);
        });
    }
    
    setupFilterListeners() {
        // Get all filter checkboxes
        const filters = {
            malls: document.getElementById('filterMalls'),
            downtown: document.getElementById('filterDowntown'),
            marina: document.getElementById('filterMarina'),
            airport: document.getElementById('filterAirport')
        };
        
        // Add change event listeners
        Object.entries(filters).forEach(([type, checkbox]) => {
            checkbox.addEventListener('change', () => {
                this.filterStores();
            });
        });
    }
    
    filterStores() {
        // Get current filter states
        const showMalls = document.getElementById('filterMalls').checked;
        const showDowntown = document.getElementById('filterDowntown').checked;
        const showMarina = document.getElementById('filterMarina').checked;
        const showAirport = document.getElementById('filterAirport').checked;
        
        // Filter markers
        this.markers.forEach(marker => {
            const store = marker.storeData;
            let shouldShow = false;
            
            switch(store.type) {
                case 'mall':
                    shouldShow = showMalls;
                    break;
                case 'downtown':
                    shouldShow = showDowntown;
                    break;
                case 'marina':
                    shouldShow = showMarina;
                    break;
                case 'airport':
                    shouldShow = showAirport;
                    break;
            }
            
            // Add or remove marker from map
            if (shouldShow) {
                if (!this.map.hasLayer(marker)) {
                    marker.addTo(this.map);
                }
            } else {
                if (this.map.hasLayer(marker)) {
                    this.map.removeLayer(marker);
                }
            }
        });
    }
    
    startRealTimeStream() {
        // Update time every second
        setInterval(() => {
            this.updateTime();
        }, 1000);
        
        // Generate new orders
        setInterval(() => {
            if (this.isStreaming) {
                this.generateNewOrder();
            }
        }, 3000 / this.streamSpeed);
        
        // Update metrics every 5 seconds
        setInterval(() => {
            if (this.isStreaming) {
                this.updateMetrics();
            }
        }, 5000);
        
        // Generate AI insights every 30 seconds
        setInterval(() => {
            if (this.isStreaming) {
                this.generateAIInsight();
            }
        }, 30000);
        
        // Update store visualization every 10 seconds
        setInterval(() => {
            if (this.isStreaming) {
                this.updateStoreVisualization();
            }
        }, 10000);
        
        // Update sync time every minute
        setInterval(() => {
            this.updateSyncTime();
        }, 60000);
    }
    
    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        document.getElementById('updateTime').textContent = timeString;
    }
    
    updateSyncTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        document.getElementById('syncTime').textContent = timeString;
    }
    
    generateNewOrder() {
        this.totalOrders++;
        this.activeCustomers = Math.floor(Math.random() * 15) + 35;
        this.storeRevenue += Math.random() * 30 + 15;
        
        const drinks = this.trendingProducts.map(p => p.name);
        const sizes = ["Tall", "Grande", "Venti"];
        const modifiers = ["with Oat Milk", "Extra Shot", "Light Ice", "Sugar Free", "Extra Caramel"];
        
        const drink = drinks[Math.floor(Math.random() * drinks.length)];
        const size = sizes[Math.floor(Math.random() * sizes.length)];
        const modifier = Math.random() > 0.4 ? modifiers[Math.floor(Math.random() * modifiers.length)] : "";
        
        const orderValue = (Math.random() * 30 + 15).toFixed(2);
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        // Update trending product sales
        const product = this.trendingProducts.find(p => p.name === drink);
        if (product) {
            product.sales++;
        }
        
        const orderStream = document.getElementById('orderStream');
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item new';
        orderItem.innerHTML = `
            <div class="order-time">${timeString}</div>
            <div class="order-content">${size} ${drink} ${modifier}</div>
            <div class="order-value">AED ${orderValue}</div>
        `;
        
        orderStream.insertBefore(orderItem, orderStream.firstChild);
        
        // Keep only last 8 orders
        if (orderStream.children.length > 8) {
            orderStream.removeChild(orderStream.lastChild);
        }
        
        // Update header counters
        document.getElementById('totalOrders').textContent = this.formatNumber(this.totalOrders);
        document.getElementById('activeCustomers').textContent = this.activeCustomers;
        
        // Update product list if needed
        if (Math.random() > 0.7) {
            this.updateProductList();
        }
    }
    
    updateMetrics() {
        // Simulate realistic metric fluctuations
        this.ordersPerMinute = (Math.random() * 2 + 7.5).toFixed(1);
        this.avgWaitTime = (Math.random() * 1.5 + 3.5).toFixed(1);
        this.sentimentScore = (Math.random() * 0.8 + 8.0).toFixed(1);
        
        // Update store layout metrics
        this.storeLayout.customers = Math.floor(Math.random() * 10) + 38;
        this.storeLayout.waitTime = this.avgWaitTime;
        this.storeLayout.occupancy = Math.floor(Math.random() * 15) + 70;
        this.storeLayout.accuracy = Math.floor(Math.random() * 6) + 90;
        
        // Update UI
        document.getElementById('ordersPerMin').textContent = this.ordersPerMinute;
        document.getElementById('avgWaitTime').textContent = this.avgWaitTime;
        document.getElementById('liveSentiment').textContent = this.sentimentScore;
        
        // Update progress bars
        document.getElementById('waitTimeBar').style.width = `${(this.avgWaitTime / 8 * 100)}%`;
        
        // Update store visualization metrics
        this.updateStoreMetrics();
    }
    
    updateStoreMetrics() {
        document.querySelector('.store-metric:nth-child(1) .metric-value').textContent = this.storeLayout.customers;
        document.querySelector('.store-metric:nth-child(2) .metric-value').textContent = this.storeLayout.waitTime + 'min';
        document.querySelector('.store-metric:nth-child(3) .metric-value').textContent = this.storeLayout.occupancy + '%';
        document.querySelector('.store-metric:nth-child(4) .metric-value').textContent = this.storeLayout.accuracy + '%';
        
        // Update store area metrics
        document.querySelector('.store-area.entrance .area-metric').textContent = `${Math.floor(this.storeLayout.customers / 2)}/min`;
        document.querySelector('.store-area.ordering .area-metric').textContent = `${this.ordersPerMinute}/min`;
        document.querySelector('.store-area.pickup .area-metric').textContent = `${this.storeLayout.accuracy}% efficiency`;
        document.querySelector('.store-area.seating .area-metric').textContent = `${this.storeLayout.occupancy}% occupied`;
    }
    
    initializeUI() {
        this.updateTime();
        this.updateSyncTime();
        this.generateProductList();
        this.updatePredictionChart();
        
        // Add initial chat message
        this.addChatMessage("Welcome to Starbucks AI Dashboard! I'm here to help you optimize store operations. What would you like to know?", 'ai');
    }
    
    generateProductList() {
        const productList = document.getElementById('productList');
        productList.innerHTML = '';
        
        this.trendingProducts.forEach(product => {
            const productItem = document.createElement('div');
            productItem.className = 'product-item';
            productItem.innerHTML = `
                <div class="product-name">${product.name}</div>
                <div class="product-stats">
                    <span class="product-sales">${product.sales} sold</span>
                    <span class="product-trend ${product.trend}">${product.trend === 'up' ? '↑' : product.trend === 'down' ? '↓' : '→'} ${product.percentage}%</span>
                </div>
            `;
            productList.appendChild(productItem);
        });
    }
    
    updateProductList() {
        // Update sales numbers with some randomness
        this.trendingProducts.forEach(product => {
            if (product.trend === 'up') {
                product.sales += Math.floor(Math.random() * 3) + 1;
            } else if (product.trend === 'down') {
                product.sales += Math.floor(Math.random() * 2);
            } else {
                product.sales += Math.floor(Math.random() * 2) + 1;
            }
        });
        
        this.generateProductList();
    }
    
    updatePredictionChart() {
        const bars = document.querySelectorAll('.prediction-bar');
        const hours = ['Now', '+1h', '+2h', '+3h', '+4h'];
        const baseRevenue = 1240;
        
        bars.forEach((bar, index) => {
            let height;
            let value;
            
            switch(index) {
                case 0: // Now
                    height = 65;
                    value = baseRevenue;
                    break;
                case 1: // +1h
                    height = 85;
                    value = baseRevenue * 1.3;
                    break;
                case 2: // +2h (peak)
                    height = 95;
                    value = baseRevenue * 1.46;
                    break;
                case 3: // +3h
                    height = 78;
                    value = baseRevenue * 1.23;
                    break;
                case 4: // +4h
                    height = 60;
                    value = baseRevenue * 0.95;
                    break;
            }
            
            bar.style.height = `${height}%`;
            bar.dataset.value = `AED ${this.formatNumber(value)}`;
            bar.querySelector('.bar-label').textContent = hours[index];
        });
    }
    
    startCustomerAnimation() {
        // Animate customer dots
        setInterval(() => {
            const dots = document.querySelectorAll('.customer-dot');
            dots.forEach(dot => {
                // Randomly move customers
                if (Math.random() > 0.7) {
                    const top = Math.random() * 80 + 10;
                    const left = Math.random() * 80 + 10;
                    dot.style.top = `${top}%`;
                    dot.style.left = `${left}%`;
                }
            });
        }, 3000);
    }
    
    updateStoreVisualization() {
        // Update heat levels based on current metrics
        const orderingArea = document.querySelector('.store-area.ordering .area-heat');
        const entranceArea = document.querySelector('.store-area.entrance .area-heat');
        const seatingArea = document.querySelector('.store-area.seating .area-heat');
        
        // Update ordering area heat based on wait time
        if (this.avgWaitTime > 5) {
            orderingArea.className = 'area-heat critical';
        } else if (this.avgWaitTime > 4) {
            orderingArea.className = 'area-heat high';
        } else {
            orderingArea.className = 'area-heat medium';
        }
        
        // Update entrance heat based on customer count
        if (this.activeCustomers > 45) {
            entranceArea.className = 'area-heat high';
        } else {
            entranceArea.className = 'area-heat medium';
        }
        
        // Update seating heat based on occupancy
        if (this.storeLayout.occupancy > 85) {
            seatingArea.className = 'area-heat high';
        } else if (this.storeLayout.occupancy > 70) {
            seatingArea.className = 'area-heat medium';
        } else {
            seatingArea.className = 'area-heat low';
        }
    }
    
    generateAIInsight() {
        this.insightsGenerated++;
        document.getElementById('totalInsights').textContent = this.insightsGenerated;
        
        // Add new insight to feed
        const insights = [
            {
                icon: 'exclamation-circle',
                title: 'Order Counter Bottleneck',
                content: `Wait times increasing at main order counter. Current avg: ${this.avgWaitTime}min`,
                new: true
            },
            {
                icon: 'arrow-up',
                title: 'Seasonal Drink Popularity',
                content: 'Iced Cardamom Latte orders up 24% vs yesterday',
                new: false
            },
            {
                icon: 'users',
                title: 'Staff Optimization Ready',
                content: 'AI suggests adding 1 cashier from 4-6 PM',
                new: false
            },
            {
                icon: 'box',
                title: 'Inventory Alert',
                content: 'Oat milk stock critical - 4.2 hours remaining',
                new: false
            },
            {
                icon: 'chart-line',
                title: 'Revenue Prediction',
                content: 'Next 2 hours projected 46% above average',
                new: false
            }
        ];
        
        const randomInsight = insights[Math.floor(Math.random() * insights.length)];
        this.addInsightToFeed(randomInsight);
    }
    
    addInsightToFeed(insight) {
        const feed = document.getElementById('insightFeed');
        const insightItem = document.createElement('div');
        insightItem.className = `insight-item ${insight.new ? 'new' : ''}`;
        insightItem.innerHTML = `
            <div class="insight-icon">
                <i class="fas fa-${insight.icon}"></i>
            </div>
            <div class="insight-content">
                <h5>${insight.title}</h5>
                <p>${insight.content}</p>
                <div class="insight-time">Just now</div>
            </div>
        `;
        
        feed.insertBefore(insightItem, feed.firstChild);
        
        // Keep only last 5 insights
        if (feed.children.length > 5) {
            feed.removeChild(feed.lastChild);
        }
    }
    
    setupEventListeners() {
        // Pause/resume stream
        document.getElementById('pauseStream').addEventListener('click', () => {
            this.isStreaming = !this.isStreaming;
            const btn = document.getElementById('pauseStream');
            const icon = btn.querySelector('i');
            
            if (this.isStreaming) {
                icon.className = 'fas fa-pause';
                btn.innerHTML = '<i class="fas fa-pause"></i> Pause';
            } else {
                icon.className = 'fas fa-play';
                btn.innerHTML = '<i class="fas fa-play"></i> Resume';
            }
        });
        
        // Speed control
        document.getElementById('speedUp').addEventListener('click', () => {
            this.streamSpeed = Math.min(4, this.streamSpeed * 2);
            this.updateSpeedDisplay();
        });
        
        document.getElementById('speedDown').addEventListener('click', () => {
            this.streamSpeed = Math.max(0.25, this.streamSpeed / 2);
            this.updateSpeedDisplay();
        });
        
        // Emergency protocol
        document.querySelector('.emergency-btn').addEventListener('click', () => {
            this.showEmergencyModal();
        });
        
        // Time selector
        document.querySelectorAll('.time-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.switchTimeRange(e.target.textContent);
            });
        });
        
        // View mode buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.switchViewMode(e.target.dataset.view);
            });
        });
        
        // Implement buttons
        document.querySelectorAll('.implement-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const suggestion = e.target.closest('.suggestion-item');
                const title = suggestion.querySelector('h5').textContent;
                this.implementSuggestion(title);
            });
        });
        
        // Order button
        document.querySelector('.order-btn').addEventListener('click', () => {
            this.placeAutoOrder();
        });
        
        // Export button
        document.querySelector('.export-btn').addEventListener('click', () => {
            this.exportReport();
        });
        
        // Chat input
        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }
    
    updateSpeedDisplay() {
        document.getElementById('speedValue').textContent = `${this.streamSpeed}x`;
    }
    
    switchTimeRange(range) {
        // Simulate loading different time ranges
        console.log(`Switching to ${range} view`);
        // In a real app, this would fetch data for the selected time range
    }
    
    switchViewMode(mode) {
        const storeMap = document.querySelector('.store-map');
        
        switch(mode) {
            case 'heatmap':
                storeMap.style.background = 'linear-gradient(135deg, var(--background) 0%, #f0f7f4 100%)';
                break;
            case 'traffic':
                storeMap.style.background = 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%)';
                break;
            case 'efficiency':
                storeMap.style.background = 'linear-gradient(135deg, #f0fdf4 0%, #f7fee7 100%)';
                break;
        }
    }
    
    showEmergencyModal() {
        const modal = document.getElementById('emergencyModal');
        modal.classList.add('active');
    }
    
    implementSuggestion(title) {
        // Show confirmation
        alert(`Implementing: ${title}\n\nThe AI will monitor the impact of this change and provide feedback in 30 minutes.`);
        
        // Update button state
        const btn = event.target;
        btn.innerHTML = '<i class="fas fa-check"></i> Implemented';
        btn.style.background = 'var(--success)';
        btn.disabled = true;
        
        // Track implementation
        setTimeout(() => {
            this.addChatMessage(`I've implemented "${title}". Monitoring impact now...`, 'ai');
        }, 1000);
    }
    
    placeAutoOrder() {
        alert('Auto-order placed for:\n- Oat Milk: 48 units\n- Caramel Syrup: 24 units\n\nDelivery ETA: 2 hours');
        
        // Update inventory status
        const inventoryItems = document.querySelectorAll('.inventory-item');
        inventoryItems.forEach(item => {
            if (item.classList.contains('critical') || item.classList.contains('warning')) {
                item.classList.remove('critical', 'warning');
                item.classList.add('normal');
                const stockElement = item.querySelector('.item-stock');
                const detailElement = item.querySelector('.item-detail');
                
                if (stockElement.textContent.includes('Oat Milk')) {
                    stockElement.textContent = '48 units arriving';
                    detailElement.textContent = 'Delivery in 2 hours';
                } else if (stockElement.textContent.includes('Caramel Syrup')) {
                    stockElement.textContent = '24 units arriving';
                    detailElement.textContent = 'Delivery in 2 hours';
                } else {
                    stockElement.textContent = 'Order placed';
                    detailElement.textContent = 'Delivery scheduled';
                }
            }
        });
        
        // Update button
        const btn = event.target;
        btn.innerHTML = '<i class="fas fa-check"></i> Ordered';
        btn.style.background = 'var(--success)';
        btn.disabled = true;
    }
    
    exportReport() {
        const now = new Date();
        const timestamp = now.toISOString().split('T')[0];
        const filename = `starbucks-report-${timestamp}.pdf`;
        
        alert(`Report exported: ${filename}\n\nContains:\n- Performance metrics\n- AI insights\n- Optimization recommendations\n- Inventory status`);
    }
    
    askQuestion(type) {
        const input = document.getElementById('chatInput');
        let question = '';
        
        switch(type) {
            case 'performance':
                question = "How is store performance today?";
                break;
            case 'trends':
                question = "What are today's trends?";
                break;
            case 'staffing':
                question = "Any staffing recommendations?";
                break;
            case 'inventory':
                question = "What's the inventory status?";
                break;
        }
        
        input.value = question;
        this.sendMessage();
    }
    
    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message
        this.addChatMessage(message, 'user');
        
        // Clear input
        input.value = '';
        
        // Simulate AI thinking
        setTimeout(() => {
            const response = this.getAIResponse(message);
            this.addChatMessage(response, 'ai');
        }, 800);
    }
    
    addChatMessage(text, sender) {
        const chatHistory = document.getElementById('chatHistory');
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        if (sender === 'ai') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-mug-hot"></i>
                </div>
                <div class="message-content">
                    <p>${text}</p>
                    <div class="message-time">${timeString}</div>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="message-content">
                    <p>${text}</p>
                    <div class="message-time">${timeString}</div>
                </div>
            `;
        }
        
        chatHistory.appendChild(messageDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }
    
    getAIResponse(message) {
        const lowerMsg = message.toLowerCase();
        
        if (lowerMsg.includes('performance') || lowerMsg.includes('how is') || lowerMsg.includes('metrics')) {
            return this.aiResponses.performance;
        } else if (lowerMsg.includes('trend') || lowerMsg.includes('popular') || lowerMsg.includes('today')) {
            return this.aiResponses.trends;
        } else if (lowerMsg.includes('staff') || lowerMsg.includes('employee') || lowerMsg.includes('team')) {
            return this.aiResponses.staffing;
        } else if (lowerMsg.includes('inventory') || lowerMsg.includes('stock') || lowerMsg.includes('supply')) {
            return this.aiResponses.inventory;
        } else if (lowerMsg.includes('optimiz') || lowerMsg.includes('improve') || lowerMsg.includes('recommend')) {
            return this.aiResponses.optimization;
        } else {
            return this.aiResponses.default;
        }
    }
    
    updateAllMetrics() {
        document.getElementById('totalOrders').textContent = this.formatNumber(this.totalOrders);
        document.getElementById('activeCustomers').textContent = this.activeCustomers;
        document.getElementById('ordersPerMin').textContent = this.ordersPerMinute;
        document.getElementById('avgWaitTime').textContent = this.avgWaitTime;
        document.getElementById('liveSentiment').textContent = this.sentimentScore;
        document.getElementById('totalInsights').textContent = this.insightsGenerated;
        
        this.updateStoreMetrics();
    }
    
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    
    handleChatInput(event) {
        if (event.key === 'Enter') {
            this.sendMessage();
        }
    }
}

// Modal functions
function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

function activateEmergencyProtocol() {
    alert('Emergency protocol activated!\n\nActions taken:\n1. Additional barista deployed\n2. Mobile-only queue activated\n3. Manager notified\n4. Customer notifications sent');
    closeModal();
}

// Global functions for HTML onclick handlers
window.askQuestion = (type) => starbucksAI.askQuestion(type);
window.sendMessage = () => starbucksAI.sendMessage();
window.handleChatInput = (e) => starbucksAI.handleChatInput(e);
window.closeModal = closeModal;
window.activateEmergencyProtocol = activateEmergencyProtocol;

// Initialize the application
const starbucksAI = new StarbucksAIDashboard();

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modals = document.querySelectorAll('.modal.active');
    modals.forEach(modal => {
        if (event.target === modal) {
            closeModal();
        }
    });
});

window.switchMapLayer = (layer) => starbucksAI.switchMapLayer(layer);

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl + P to pause/resume
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        document.getElementById('pauseStream').click();
    }
    
    // Ctrl + E for emergency
    if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        document.querySelector('.emergency-btn').click();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        closeModal();
    }
});
