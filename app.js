// Shantai Cleaning Services App JavaScript

// App data
const appData = {
    services: {
        residential: {
            name: "Residential Cleaning",
            icon: "🏠",
            subServices: [
                {"name": "Regular House Cleaning", "price": "₹500-800", "duration": "2-3 hours", "minPrice": 500, "maxPrice": 800},
                {"name": "Deep Cleaning", "price": "₹1200-2000", "duration": "4-6 hours", "minPrice": 1200, "maxPrice": 2000},
                {"name": "Post-Renovation Cleaning", "price": "₹1500-2500", "duration": "5-8 hours", "minPrice": 1500, "maxPrice": 2500},
                {"name": "Kitchen & Bathroom Sanitization", "price": "₹600-1000", "duration": "2-3 hours", "minPrice": 600, "maxPrice": 1000}
            ]
        },
        office: {
            name: "Office Cleaning",
            icon: "🏢",
            subServices: [
                {"name": "Commercial Space Cleaning", "price": "₹1000-3000", "duration": "3-5 hours", "minPrice": 1000, "maxPrice": 3000},
                {"name": "Workspace Sanitization", "price": "₹800-1500", "duration": "2-4 hours", "minPrice": 800, "maxPrice": 1500},
                {"name": "Reception Cleaning", "price": "₹500-800", "duration": "1-2 hours", "minPrice": 500, "maxPrice": 800},
                {"name": "Daily/Weekly Packages", "price": "₹2000-5000", "duration": "Ongoing", "minPrice": 2000, "maxPrice": 5000}
            ]
        },
        deepCleaning: {
            name: "Deep Cleaning Services",
            icon: "🧽",
            subServices: [
                {"name": "Comprehensive Deep Clean", "price": "₹1500-3000", "duration": "6-8 hours", "minPrice": 1500, "maxPrice": 3000},
                {"name": "Carpet & Upholstery Cleaning", "price": "₹800-1500", "duration": "3-4 hours", "minPrice": 800, "maxPrice": 1500},
                {"name": "Kitchen Appliance Cleaning", "price": "₹600-1000", "duration": "2-3 hours", "minPrice": 600, "maxPrice": 1000},
                {"name": "Bathroom Deep Sanitization", "price": "₹700-1200", "duration": "2-4 hours", "minPrice": 700, "maxPrice": 1200}
            ]
        },
        waterTank: {
            name: "Water Tank Cleaning",
            icon: "💧",
            subServices: [
                {"name": "Overhead Tank Cleaning", "price": "₹800-1200", "duration": "3-4 hours", "minPrice": 800, "maxPrice": 1200},
                {"name": "Underground Tank Cleaning", "price": "₹1000-1500", "duration": "4-5 hours", "minPrice": 1000, "maxPrice": 1500},
                {"name": "Chemical-free Methods", "price": "₹900-1300", "duration": "3-4 hours", "minPrice": 900, "maxPrice": 1300},
                {"name": "Regular Maintenance", "price": "₹700-1000", "duration": "2-3 hours", "minPrice": 700, "maxPrice": 1000}
            ]
        },
        window: {
            name: "Window Cleaning",
            icon: "🪟",
            subServices: [
                {"name": "Interior Window Cleaning", "price": "₹300-600", "duration": "1-2 hours", "minPrice": 300, "maxPrice": 600},
                {"name": "Exterior Window Cleaning", "price": "₹400-800", "duration": "2-3 hours", "minPrice": 400, "maxPrice": 800},
                {"name": "High-rise Window Cleaning", "price": "₹600-1000", "duration": "3-4 hours", "minPrice": 600, "maxPrice": 1000},
                {"name": "Commercial Window Cleaning", "price": "₹800-1500", "duration": "3-5 hours", "minPrice": 800, "maxPrice": 1500}
            ]
        }
    },
    timeSlots: [
        {"time": "9:00 AM - 11:00 AM", "available": true},
        {"time": "11:00 AM - 1:00 PM", "available": true},
        {"time": "1:00 PM - 3:00 PM", "available": false},
        {"time": "3:00 PM - 5:00 PM", "available": true},
        {"time": "5:00 PM - 7:00 PM", "available": true}
    ],
    companyInfo: {
        name: "Shantai Cleaning Services",
        tagline: "Cleanliness is our Responsibility - Your Health is our Priority!",
        phone: "9890929275",
        instagram: "@shantai_clining",
        serviceArea: "Kolhapur, Ichalkaranji & Nearby Villages",
        email: "info@shantaicleaningservices.com"
    }
};

// App state
let currentScreen = 'splash-screen';
let selectedService = null;
let selectedSubServices = [];
let selectedTimeSlot = null;
let bookingData = {};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('App initializing...');
    initializeApp();
});

function initializeApp() {
    console.log('Setting up splash screen timeout...');
    // Show splash screen for 2.5 seconds
    setTimeout(() => {
        console.log('Transitioning to home screen...');
        showScreen('home-screen');
        setMinDate();
    }, 2500);
}

function showScreen(screenId) {
    console.log('Showing screen:', screenId);
    
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenId;
        
        // Update navigation
        updateNavigation(screenId);
        
        // Screen-specific setup
        if (screenId === 'booking-screen') {
            setupBookingScreen();
        }
    } else {
        console.error('Screen not found:', screenId);
    }
}

function updateNavigation(activeScreen) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Find and activate corresponding nav item
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const navLabel = item.querySelector('.nav-label').textContent.toLowerCase();
        if ((navLabel === 'home' && activeScreen === 'home-screen') ||
            (navLabel === 'services' && activeScreen === 'service-details-screen') ||
            (navLabel === 'book' && activeScreen === 'booking-screen') ||
            (navLabel === 'profile' && activeScreen === 'profile-screen') ||
            (navLabel === 'contact' && activeScreen === 'contact-screen')) {
            item.classList.add('active');
        }
    });
}

function selectService(serviceKey) {
    console.log('Service selected:', serviceKey);
    selectedService = serviceKey;
    const service = appData.services[serviceKey];
    
    // Update service details screen
    document.getElementById('service-title').textContent = service.name;
    
    // Clear previous selections
    selectedSubServices = [];
    updateSelectedServicesList();
    
    // Populate sub-services
    const subServicesList = document.getElementById('sub-services-list');
    subServicesList.innerHTML = '';
    
    service.subServices.forEach((subService, index) => {
        const subServiceElement = createSubServiceElement(subService, index);
        subServicesList.appendChild(subServiceElement);
    });
    
    // Show service details screen
    showScreen('service-details-screen');
}

function createSubServiceElement(subService, index) {
    const div = document.createElement('div');
    div.className = 'sub-service-item';
    div.onclick = () => toggleSubService(index);
    
    div.innerHTML = `
        <div class="sub-service-header">
            <h4 class="sub-service-name">${subService.name}</h4>
            <span class="sub-service-price">${subService.price}</span>
        </div>
        <div class="sub-service-duration">Duration: ${subService.duration}</div>
    `;
    
    return div;
}

function toggleSubService(index) {
    const subServiceElements = document.querySelectorAll('.sub-service-item');
    const element = subServiceElements[index];
    const service = appData.services[selectedService];
    const subService = service.subServices[index];
    
    const existingIndex = selectedSubServices.findIndex(s => s.index === index);
    
    if (existingIndex > -1) {
        // Remove service
        selectedSubServices.splice(existingIndex, 1);
        element.classList.remove('selected');
    } else {
        // Add service
        selectedSubServices.push({
            ...subService,
            index: index,
            serviceCategory: selectedService
        });
        element.classList.add('selected');
    }
    
    updateSelectedServicesList();
}

function updateSelectedServicesList() {
    const selectedServicesList = document.getElementById('selected-services-list');
    const totalEstimate = document.getElementById('total-estimate');
    const proceedButton = document.getElementById('proceed-booking');
    
    if (selectedSubServices.length === 0) {
        selectedServicesList.innerHTML = '<p>No services selected yet</p>';
        totalEstimate.style.display = 'none';
        proceedButton.style.display = 'none';
        return;
    }
    
    let html = '';
    let minTotal = 0;
    let maxTotal = 0;
    
    selectedSubServices.forEach((service, index) => {
        minTotal += service.minPrice;
        maxTotal += service.maxPrice;
        
        html += `
            <div class="selected-service">
                <div>
                    <strong>${service.name}</strong><br>
                    <small>${service.price} • ${service.duration}</small>
                </div>
                <button class="remove-service" onclick="removeSelectedService(${index})">×</button>
            </div>
        `;
    });
    
    selectedServicesList.innerHTML = html;
    totalEstimate.innerHTML = `<strong>Estimated Total: ₹${minTotal}-${maxTotal}</strong>`;
    totalEstimate.style.display = 'block';
    proceedButton.style.display = 'block';
}

function removeSelectedService(index) {
    const removedService = selectedSubServices[index];
    selectedSubServices.splice(index, 1);
    
    // Update visual selection
    const subServiceElements = document.querySelectorAll('.sub-service-item');
    subServiceElements[removedService.index].classList.remove('selected');
    
    updateSelectedServicesList();
}

function setupBookingScreen() {
    console.log('Setting up booking screen...');
    const bookingServicesList = document.getElementById('booking-services-list');
    
    if (selectedSubServices.length === 0) {
        bookingServicesList.innerHTML = '<p>No services selected</p>';
        return;
    }
    
    let html = '';
    let minTotal = 0;
    let maxTotal = 0;
    
    selectedSubServices.forEach(service => {
        minTotal += service.minPrice;
        maxTotal += service.maxPrice;
        
        html += `
            <div class="summary-item">
                <span>${service.name}</span>
                <span>${service.price}</span>
            </div>
        `;
    });
    
    html += `
        <div class="summary-item" style="border-top: 1px solid #ddd; padding-top: 10px; margin-top: 10px; font-weight: bold;">
            <span>Total Estimate</span>
            <span>₹${minTotal}-${maxTotal}</span>
        </div>
    `;
    
    bookingServicesList.innerHTML = html;
}

function selectTimeSlot(element, timeSlot) {
    if (element.classList.contains('unavailable')) {
        return;
    }
    
    // Remove previous selection
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });
    
    // Add selection to clicked slot
    element.classList.add('selected');
    selectedTimeSlot = timeSlot;
    
    console.log('Time slot selected:', timeSlot);
}

function handleBookingSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    bookingData = {
        name: document.getElementById('customer-name').value,
        phone: document.getElementById('customer-phone').value,
        address: document.getElementById('customer-address').value,
        date: document.getElementById('booking-date').value,
        timeSlot: selectedTimeSlot,
        instructions: document.getElementById('special-instructions').value,
        services: selectedSubServices,
        timestamp: new Date().toISOString(),
        reference: 'SCS' + Date.now().toString().slice(-6)
    };
    
    if (!selectedTimeSlot) {
        alert('Please select a time slot');
        return;
    }
    
    console.log('Booking data:', bookingData);
    
    // Show success modal
    showSuccessModal();
}

function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    const referenceDiv = document.getElementById('booking-reference');
    
    referenceDiv.innerHTML = `
        <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; margin: 10px 0;">
            <strong>Booking Reference:</strong> ${bookingData.reference}<br>
            <strong>Date:</strong> ${bookingData.date}<br>
            <strong>Time:</strong> ${bookingData.timeSlot}
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('success-modal').classList.add('hidden');
    
    // Reset and go to home
    selectedService = null;
    selectedSubServices = [];
    selectedTimeSlot = null;
    bookingData = {};
    
    showScreen('home-screen');
}

function navigateToScreen(screenId) {
    console.log('Navigation to:', screenId);
    
    // Handle specific navigation logic
    if (screenId === 'service-details-screen' && !selectedService) {
        // If no service selected, stay on current screen or go to home
        return;
    }
    
    if (screenId === 'booking-screen' && selectedSubServices.length === 0) {
        // If no services selected for booking, show alert
        alert('Please select services first');
        return;
    }
    
    showScreen(screenId);
}

function setMinDate() {
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const minDate = tomorrow.toISOString().split('T')[0];
        dateInput.setAttribute('min', minDate);
        
        console.log('Minimum date set to:', minDate);
    }
}

// Utility functions for debugging
window.appDebug = {
    showScreen: showScreen,
    selectService: selectService,
    appData: appData,
    currentState: () => ({
        currentScreen,
        selectedService,
        selectedSubServices,
        selectedTimeSlot,
        bookingData
    })
};

console.log('Shantai Cleaning Services App loaded successfully!');