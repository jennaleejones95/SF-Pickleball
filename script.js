// San Francisco Pickleball Courts Data with Weather
const courtsData = [
    {
        id: 1,
        name: "Julius Kahn Playground",
        district: "Pacific Heights",
        address: "West Pacific Ave & Spruce St",
        courts: 6,
        type: "dedicated",
        status: "available",
        nextAvailable: null,
        openPlay: "6:00 AM - 10:00 AM, 6:00 PM - 8:00 PM",
        reservable: true,
        nets: true,
        lighting: false,
        restrooms: true,
        parking: true,
        outdoor: true,
        coords: { lat: 37.7849, lng: -122.4594 },
        description: "Popular dedicated pickleball courts in Pacific Heights with great views of the Golden Gate Bridge.",
        amenityDetails: {
            nets: "Permanent nets provided",
            lighting: "No lighting - daylight play only",
            restrooms: "Clean restroom facilities on-site",
            parking: "Free street parking available",
            surface: "Recently resurfaced courts in excellent condition"
        }
    },
    {
        id: 2,
        name: "Sunset Recreation Center",
        district: "Sunset",
        address: "2201 Lawton St",
        courts: 4,
        type: "dedicated",
        status: "busy",
        nextAvailable: "2:30 PM",
        openPlay: "7:00 AM - 9:00 AM, 5:00 PM - 7:00 PM",
        reservable: true,
        nets: true,
        lighting: true,
        restrooms: true,
        parking: true,
        outdoor: true,
        coords: { lat: 37.7433, lng: -122.4702 },
        description: "Modern recreation center with well-maintained courts and evening lighting.",
        amenityDetails: {
            nets: "Tournament-quality permanent nets",
            lighting: "LED lighting for evening play until 9 PM",
            restrooms: "Full facility with changing rooms",
            parking: "Large parking lot available",
            surface: "Professional-grade court surface"
        }
    },
    {
        id: 3,
        name: "Crocker Amazon Playground",
        district: "Sunset",
        address: "799 Moscow St",
        courts: 8,
        type: "dedicated",
        status: "available",
        nextAvailable: null,
        openPlay: "6:00 AM - 10:00 AM, 4:00 PM - 8:00 PM",
        reservable: true,
        nets: true,
        lighting: true,
        restrooms: true,
        parking: true,
        outdoor: true,
        coords: { lat: 37.7142, lng: -122.4536 },
        description: "Large complex with 8 dedicated courts and excellent lighting for evening play.",
        amenityDetails: {
            nets: "High-quality permanent nets on all courts",
            lighting: "Full LED lighting system until 10 PM",
            restrooms: "Modern facilities with family rooms",
            parking: "Ample free parking available",
            surface: "Newly resurfaced with premium court materials"
        }
    },
    {
        id: 4,
        name: "Mission Recreation Center",
        district: "Mission",
        address: "2450 Harrison St",
        courts: 2,
        type: "shared",
        status: "reserved",
        nextAvailable: "4:00 PM",
        openPlay: "8:00 AM - 10:00 AM, 6:00 PM - 8:00 PM",
        reservable: true,
        nets: false,
        lighting: true,
        restrooms: true,
        parking: false,
        outdoor: true,
        coords: { lat: 37.7749, lng: -122.4194 }
    },
    {
        id: 5,
        name: "Balboa Park Tennis Courts",
        district: "Richmond",
        address: "Balboa Park",
        courts: 3,
        type: "shared",
        status: "available",
        nextAvailable: null,
        openPlay: "7:00 AM - 9:00 AM, 5:00 PM - 7:00 PM",
        reservable: true,
        nets: false,
        lighting: false,
        restrooms: true,
        parking: true,
        outdoor: true,
        coords: { lat: 37.7216, lng: -122.4899 }
    },
    {
        id: 6,
        name: "Alice Chalmers Playground",
        district: "Richmond",
        address: "1520 Golden Gate Ave",
        courts: 2,
        type: "dedicated",
        status: "available",
        nextAvailable: null,
        openPlay: "6:00 AM - 10:00 AM",
        reservable: false,
        nets: true,
        lighting: false,
        restrooms: true,
        parking: false,
        outdoor: true,
        coords: { lat: 37.7794, lng: -122.4477 }
    },
    {
        id: 7,
        name: "Dolores Park Tennis Courts",
        district: "Castro",
        address: "Dolores St & 20th St",
        courts: 2,
        type: "shared",
        status: "busy",
        nextAvailable: "3:15 PM",
        openPlay: "First come, first served",
        reservable: false,
        nets: false,
        lighting: false,
        restrooms: true,
        parking: false,
        outdoor: true,
        coords: { lat: 37.7596, lng: -122.4269 }
    },
    {
        id: 8,
        name: "Marina Green Courts",
        district: "Marina",
        address: "Marina Blvd",
        courts: 4,
        type: "shared",
        status: "available",
        nextAvailable: null,
        openPlay: "6:00 AM - 8:00 AM, 6:00 PM - 8:00 PM",
        reservable: true,
        nets: false,
        lighting: false,
        restrooms: true,
        parking: true,
        outdoor: true,
        coords: { lat: 37.8044, lng: -122.4491 }
    },
    {
        id: 9,
        name: "South Park Recreation Center",
        district: "SOMA",
        address: "635 Townsend St",
        courts: 2,
        type: "dedicated",
        status: "maintenance",
        nextAvailable: "Tomorrow 8:00 AM",
        openPlay: "Closed for maintenance",
        reservable: false,
        nets: true,
        lighting: true,
        restrooms: true,
        parking: false,
        outdoor: false,
        coords: { lat: 37.7708, lng: -122.3911 }
    },
    {
        id: 10,
        name: "Golden Gate Park Tennis Complex",
        district: "Richmond",
        address: "Golden Gate Park",
        courts: 6,
        type: "shared",
        status: "reserved",
        nextAvailable: "5:00 PM",
        openPlay: "7:00 AM - 9:00 AM",
        reservable: true,
        nets: false,
        lighting: true,
        restrooms: true,
        parking: true,
        outdoor: true,
        coords: { lat: 37.7694, lng: -122.4862 }
    }
];

// Global variables
let currentCourts = [...courtsData];
let lastUpdateTime = new Date();
let userLocation = null;
let currentModal = null;
let weatherData = null;

// Initialize favorites from localStorage
let favorites = JSON.parse(localStorage.getItem('sf-pickleball-favorites') || '[]');

// Weather simulation data
const weatherConditions = [
    { icon: 'fas fa-sun', temp: 72, condition: 'Sunny' },
    { icon: 'fas fa-cloud-sun', temp: 68, condition: 'Partly Cloudy' },
    { icon: 'fas fa-cloud', temp: 65, condition: 'Overcast' },
    { icon: 'fas fa-cloud-rain', temp: 60, condition: 'Light Rain' }
];

// Simulate current weather (in real app, this would be from API)
function getCurrentWeather() {
    return weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeWeather();
    requestUserLocation();
    loadCourts();
    updateLastUpdateTime();
    
    // Simulate periodic updates every 5 minutes
    setInterval(() => {
        simulateStatusUpdates();
        if (shouldAutoRefresh()) {
            loadCourts();
            updateLastUpdateTime();
        }
    }, 300000); // 5 minutes
});

// Initialize weather data
function initializeWeather() {
    weatherData = getCurrentWeather();
}

// Request user's location for distance calculation
function requestUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                // Refresh courts to show distances
                if (currentCourts.length > 0) {
                    renderCourts(currentCourts);
                }
            },
            (error) => {
                console.log('Location access denied or unavailable');
                // Continue without location features
            }
        );
    }
}

// Calculate distance between two points
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 3959; // Earth's radius in miles
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// Favorites management
function toggleFavorite(courtId) {
    const index = favorites.indexOf(courtId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(courtId);
    }
    localStorage.setItem('sf-pickleball-favorites', JSON.stringify(favorites));
    
    // Update the heart icon
    const heartBtn = document.querySelector(`button[onclick="toggleFavorite(${courtId})"]`);
    if (heartBtn) {
        heartBtn.classList.toggle('favorited', favorites.includes(courtId));
    }
    
    // Re-filter if showing favorites only
    const favoritesFilter = document.getElementById('favoritesFilter').value;
    if (favoritesFilter === 'favorites') {
        filterCourts();
    }
}

// Load and display courts
function loadCourts() {
    const courtsGrid = document.getElementById('courtsGrid');
    
    // Show loading state
    courtsGrid.innerHTML = `
        <div class="loading">
            <i class="fas fa-spinner fa-spin"></i>
            Loading court data...
        </div>
    `;
    
    // Simulate loading delay
    setTimeout(() => {
        renderCourts(currentCourts);
    }, 800);
}

// Render courts to the DOM
function renderCourts(courts) {
    const courtsGrid = document.getElementById('courtsGrid');
    
    if (courts.length === 0) {
        courtsGrid.innerHTML = `
            <div class="loading">
                <i class="fas fa-search"></i>
                No courts match your current filters.
            </div>
        `;
        return;
    }
    
    courtsGrid.innerHTML = courts.map(court => {
        const distance = userLocation && court.coords 
            ? calculateDistance(userLocation.lat, userLocation.lng, court.coords.lat, court.coords.lng)
            : null;
        
        const weather = court.outdoor ? weatherData : null;
        const isFavorited = favorites.includes(court.id);
        
        return `
            <div class="court-card clickable ${court.status}" data-district="${court.district}" data-type="${court.type}" data-status="${court.status}" onclick="openModal(${court.id})">
                <div class="court-header">
                    <h3 class="court-name">${court.name}</h3>
                    <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" onclick="event.stopPropagation(); toggleFavorite(${court.id})">
                        <i class="${isFavorited ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <div class="court-status ${court.status}">
                        <span class="status-dot ${court.status}"></span>
                        ${getStatusText(court.status)}
                    </div>
                </div>
                
                ${weather || distance ? `
                    <div class="weather-distance">
                        ${weather ? `
                            <div class="weather-info">
                                <i class="${weather.icon}"></i>
                                <span>${weather.temp}°F ${weather.condition}</span>
                            </div>
                        ` : ''}
                        ${distance ? `
                            <div class="distance-info">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${distance.toFixed(1)} mi away</span>
                            </div>
                        ` : ''}
                    </div>
                ` : ''}
                
                <div class="court-details">
                    <div class="detail-row">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${court.address}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-layer-group"></i>
                        <span>${court.courts} Court${court.courts > 1 ? 's' : ''}</span>
                        <span class="court-type-badge ${court.type}">${court.type === 'dedicated' ? 'Dedicated' : 'Shared Tennis'}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-clock"></i>
                        <span>${court.openPlay}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-volleyball-ball"></i>
                        <span>Nets: ${court.nets ? 'Provided' : 'Bring your own'}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-lightbulb"></i>
                        <span>Lighting: ${court.lighting ? 'Yes' : 'No'}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-car"></i>
                        <span>Parking: ${court.parking ? 'Available' : 'Street only'}</span>
                    </div>
                </div>
                
                ${court.nextAvailable ? `
                    <div class="next-available">
                        Next available: ${court.nextAvailable}
                    </div>
                ` : ''}
                
                <div class="view-details-hint">Click for more details</div>
                
                <button class="reserve-btn" ${!court.reservable || court.status === 'maintenance' ? 'disabled' : ''} onclick="event.stopPropagation(); handleReservation(${court.id})">
                    ${getReserveButtonText(court)}
                </button>
            </div>
        `;
    }).join('');
}

// Get status display text
function getStatusText(status) {
    const statusMap = {
        'available': 'Available',
        'busy': 'Currently Busy',
        'reserved': 'Reserved',
        'maintenance': 'Maintenance'
    };
    return statusMap[status] || status;
}

// Get reserve button text
function getReserveButtonText(court) {
    if (court.status === 'maintenance') return 'Under Maintenance';
    if (!court.reservable) return 'Walk-in Only';
    if (court.status === 'available') return 'Reserve Now';
    return 'Join Waitlist';
}

// Handle reservation attempts
function handleReservation(courtId) {
    const court = courtsData.find(c => c.id === courtId);
    if (!court) return;
    
    // Simulate reservation process
    const button = event.target;
    const originalText = button.textContent;
    
    button.textContent = 'Processing...';
    button.disabled = true;
    
    setTimeout(() => {
        alert(`Redirecting to SF Recreation & Parks reservation system for ${court.name}.\n\nIn a real implementation, this would open the Spotery reservation page.`);
        button.textContent = originalText;
        button.disabled = court.status === 'maintenance' || !court.reservable;
    }, 1500);
}

// Filter courts based on selected criteria
function filterCourts() {
    const searchFilter = document.getElementById('searchFilter').value.toLowerCase();
    const districtFilter = document.getElementById('districtFilter').value;
    const availabilityFilter = document.getElementById('availabilityFilter').value;
    const courtTypeFilter = document.getElementById('courtTypeFilter').value;
    const favoritesFilter = document.getElementById('favoritesFilter').value;
    
    let filteredCourts = [...courtsData];
    
    // Filter by search text
    if (searchFilter) {
        filteredCourts = filteredCourts.filter(court => 
            court.name.toLowerCase().includes(searchFilter) ||
            court.address.toLowerCase().includes(searchFilter) ||
            court.district.toLowerCase().includes(searchFilter)
        );
    }
    
    // Filter by district
    if (districtFilter) {
        filteredCourts = filteredCourts.filter(court => court.district === districtFilter);
    }
    
    // Filter by availability
    if (availabilityFilter) {
        switch (availabilityFilter) {
            case 'available':
                filteredCourts = filteredCourts.filter(court => court.status === 'available');
                break;
            case 'busy':
                filteredCourts = filteredCourts.filter(court => court.status === 'busy');
                break;
            case 'reservable':
                filteredCourts = filteredCourts.filter(court => 
                    court.reservable && court.status !== 'maintenance'
                );
                break;
        }
    }
    
    // Filter by court type
    if (courtTypeFilter) {
        filteredCourts = filteredCourts.filter(court => court.type === courtTypeFilter);
    }
    
    // Filter by favorites
    if (favoritesFilter === 'favorites') {
        filteredCourts = filteredCourts.filter(court => favorites.includes(court.id));
    }
    
    currentCourts = filteredCourts;
    renderCourts(currentCourts);
}

// Refresh data
function refreshData() {
    const refreshBtn = document.querySelector('.refresh-btn');
    const icon = refreshBtn.querySelector('i');
    
    // Add spinning animation
    icon.classList.add('fa-spin');
    refreshBtn.disabled = true;
    
    // Simulate status updates
    simulateStatusUpdates();
    
    setTimeout(() => {
        loadCourts();
        updateLastUpdateTime();
        
        // Remove spinning animation
        icon.classList.remove('fa-spin');
        refreshBtn.disabled = false;
    }, 1500);
}

// Simulate realistic status changes
function simulateStatusUpdates() {
    const currentTime = new Date();
    const hour = currentTime.getHours();
    
    courtsData.forEach(court => {
        // Skip maintenance courts
        if (court.status === 'maintenance' && court.id === 9) return;
        
        // Simulate realistic status changes based on time of day
        const random = Math.random();
        
        if (hour >= 6 && hour <= 9) { // Morning rush
            if (random > 0.7) court.status = 'busy';
            else if (random > 0.4) court.status = 'available';
            else court.status = 'reserved';
        } else if (hour >= 17 && hour <= 20) { // Evening rush
            if (random > 0.6) court.status = 'busy';
            else if (random > 0.3) court.status = 'reserved';
            else court.status = 'available';
        } else { // Off-peak hours
            if (random > 0.8) court.status = 'busy';
            else if (random > 0.6) court.status = 'reserved';
            else court.status = 'available';
        }
        
        // Update next available times
        if (court.status !== 'available') {
            const nextHour = (hour + Math.floor(Math.random() * 3) + 1) % 24;
            const nextMinute = Math.floor(Math.random() * 4) * 15;
            court.nextAvailable = `${nextHour}:${nextMinute.toString().padStart(2, '0')}`;
        } else {
            court.nextAvailable = null;
        }
    });
}

// Update last updated time
function updateLastUpdateTime() {
    lastUpdateTime = new Date();
    const timeString = lastUpdateTime.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    document.getElementById('lastUpdated').textContent = timeString;
}

// Check if auto-refresh should occur
function shouldAutoRefresh() {
    const now = new Date();
    const timeDiff = now - lastUpdateTime;
    return timeDiff >= 300000; // 5 minutes
}

// Utility functions for responsive behavior
window.addEventListener('resize', debounce(() => {
    // Re-render if needed for responsive adjustments
    if (window.innerWidth <= 768 && currentCourts.length > 0) {
        renderCourts(currentCourts);
    }
}, 250));

// Debounce utility function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add some realistic data variations on page load
(function initializeRealisticData() {
    const currentHour = new Date().getHours();
    
    // Set more realistic initial states based on current time
    if (currentHour >= 7 && currentHour <= 9) {
        // Morning peak - more courts busy
        courtsData[1].status = 'busy';
        courtsData[3].status = 'reserved';
        courtsData[6].status = 'busy';
    } else if (currentHour >= 17 && currentHour <= 19) {
        // Evening peak - mixed states
        courtsData[0].status = 'reserved';
        courtsData[2].status = 'busy';
        courtsData[4].status = 'reserved';
        courtsData[7].status = 'busy';
    }
})();

// Modal Functions
function openModal(courtId) {
    const court = courtsData.find(c => c.id === courtId);
    if (!court) return;
    
    currentModal = courtId;
    const modal = document.getElementById('courtModal');
    
    // Populate modal content
    document.getElementById('modalCourtName').textContent = court.name;
    
    // Court information
    document.getElementById('modalCourtInfo').innerHTML = `
        <p><strong>District:</strong> ${court.district}</p>
        <p><strong>Address:</strong> ${court.address}</p>
        <p><strong>Courts Available:</strong> ${court.courts} ${court.type === 'dedicated' ? 'dedicated pickleball' : 'shared tennis/pickleball'} court${court.courts > 1 ? 's' : ''}</p>
        <p><strong>Current Status:</strong> <span class="status-text ${court.status}">${getStatusText(court.status)}</span></p>
        ${court.description ? `<p><strong>Description:</strong> ${court.description}</p>` : ''}
    `;
    
    // Schedule information
    document.getElementById('modalSchedule').innerHTML = `
        <p><strong>Open Play Hours:</strong> ${court.openPlay}</p>
        <p><strong>Reservations:</strong> ${court.reservable ? 'Available through SF Recreation & Parks' : 'Walk-in only'}</p>
        ${court.nextAvailable ? `<p><strong>Next Available:</strong> ${court.nextAvailable}</p>` : ''}
        <p><strong>Peak Hours:</strong> Generally busy 7-9 AM and 5-8 PM</p>
    `;
    
    // Amenities
    const amenities = [
        { key: 'nets', icon: 'fas fa-volleyball-ball', label: 'Nets', value: court.nets, detail: court.amenityDetails?.nets },
        { key: 'lighting', icon: 'fas fa-lightbulb', label: 'Lighting', value: court.lighting, detail: court.amenityDetails?.lighting },
        { key: 'restrooms', icon: 'fas fa-restroom', label: 'Restrooms', value: court.restrooms, detail: court.amenityDetails?.restrooms },
        { key: 'parking', icon: 'fas fa-car', label: 'Parking', value: court.parking, detail: court.amenityDetails?.parking },
        { key: 'surface', icon: 'fas fa-road', label: 'Surface', value: true, detail: court.amenityDetails?.surface || 'Standard court surface' }
    ];
    
    document.getElementById('modalAmenities').innerHTML = `
        <div class="modal-amenities">
            ${amenities.map(amenity => `
                <div class="amenity-item ${amenity.value ? '' : 'unavailable'}">
                    <i class="${amenity.icon}"></i>
                    <div>
                        <strong>${amenity.label}:</strong> ${amenity.detail || (amenity.value ? 'Available' : 'Not available')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Directions
    const distance = userLocation && court.coords 
        ? calculateDistance(userLocation.lat, userLocation.lng, court.coords.lat, court.coords.lng)
        : null;
    
    document.getElementById('modalDirections').innerHTML = `
        <p><strong>Address:</strong> ${court.address}, San Francisco, CA</p>
        ${distance ? `<p><strong>Distance:</strong> ${distance.toFixed(1)} miles from your location</p>` : ''}
        ${court.coords ? `<p><strong>Coordinates:</strong> ${court.coords.lat.toFixed(4)}, ${court.coords.lng.toFixed(4)}</p>` : ''}
        <p><strong>Public Transit:</strong> Check SF Muni routes to ${court.district} district</p>
        <p><strong>Bike Parking:</strong> Generally available near SF Recreation facilities</p>
    `;
    
    // Update reserve button
    const modalReserveBtn = document.getElementById('modalReserveBtn');
    modalReserveBtn.textContent = getReserveButtonText(court);
    modalReserveBtn.disabled = !court.reservable || court.status === 'maintenance';
    
    // Show modal
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    const modal = document.getElementById('courtModal');
    modal.classList.remove('show');
    document.body.style.overflow = ''; // Restore scrolling
    currentModal = null;
}

function handleModalReservation() {
    if (currentModal) {
        handleReservation(currentModal);
    }
}

// Close modal when clicking outside of it
document.addEventListener('click', function(event) {
    const modal = document.getElementById('courtModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && currentModal) {
        closeModal();
    }
});
