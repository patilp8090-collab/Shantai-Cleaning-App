// Shantai Cleaning Services App JavaScript

// App data
const appData = {
  services: {
    residential: {
      name: "Residential Cleaning",
      icon: "🏠",
      subServices: [
        {"name": "Regular House Cleaning", "price": "₹500-800", "duration": "2-3 hours"},
        {"name": "Deep Cleaning", "price": "₹1200-2000", "duration": "4-6 hours"},
        {"name": "Post-Renovation Cleaning", "price": "₹1500-2500", "duration": "5-8 hours"},
        {"name": "Kitchen & Bathroom Sanitization", "price": "₹600-1000", "duration": "2-3 hours"}
      ]
    },
    office: {
      name: "Office Cleaning",
      icon: "🏢",
      subServices: [
        {"name": "Commercial Space Cleaning", "price": "₹1000-3000", "duration": "3-5 hours"},
        {"name": "Workspace Sanitization", "price": "₹800-1500", "duration": "2-4 hours"},
        {"name": "Reception Cleaning", "price": "₹500-800", "duration": "1-2 hours"},
        {"name": "Daily/Weekly Packages", "price": "₹2000-5000", "duration": "Ongoing"}
      ]
    },
    deepCleaning: {
      name: "Deep Cleaning Services",
      icon: "🧽",
      subServices: [
        {"name": "Comprehensive Deep Clean", "price": "₹1500-3000", "duration": "6-8 hours"},
        {"name": "Carpet & Upholstery Cleaning", "price": "₹800-1500", "duration": "3-4 hours"},
        {"name": "Kitchen Appliance Cleaning", "price": "₹600-1000", "duration": "2-3 hours"},
        {"name": "Bathroom Deep Sanitization", "price": "₹700-1200", "duration": "2-4 hours"}
      ]
    },
    waterTank: {
      name: "Water Tank Cleaning",
      icon: "💧",
      subServices: [
        {"name": "Overhead Tank Cleaning", "price": "₹800-1200", "duration": "3-4 hours"},
        {"name": "Underground Tank Cleaning", "price": "₹1000-1500", "duration": "4-5 hours"},
        {"name": "Chemical-free Methods", "price": "₹900-1300", "duration": "3-4 hours"},
        {"name": "Regular Maintenance", "price": "₹700-1000", "duration": "2-3 hours"}
      ]
    },
    window: {
      name: "Window Cleaning",
      icon: "🪟",
      subServices: [
        {"name": "Interior Window Cleaning", "price": "₹300-600", "duration": "1-2 hours"},
        {"name": "Exterior Window Cleaning", "price": "₹400-800", "duration": "2-3 hours"},
        {"name": "High-rise Window Cleaning", "price": "₹600-1000", "duration": "3-4 hours"},
        {"name": "Commercial Window Cleaning", "price": "₹800-1500", "duration": "3-5 hours"}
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
  initializeApp();
});

function initializeApp() {
  // Show splash screen for 3 seconds
  setTimeout(() => {
    showScreen('home-screen');
    setupEventListeners();
    setupNavigation();
    setMinDate();
  }, 3000);
}

function setupEventListeners() {
  // Service card clicks
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
      const serviceKey = this.dataset.service;
      selectService(serviceKey);
    });
  });

  // Bottom navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
      const screen = this.dataset.screen;
      if (screen === 'service-details-screen' && !selectedService) {
        // If no service selected, show home screen
        showScreen('home-screen');
        updateNavigation('home-screen');
      } else if (screen === 'booking-screen' && selectedSubServices.length === 0) {
        // If no services selected, show service details or home
        if (selectedService) {
          showScreen('service-details-screen');
          updateNavigation('service-details-screen');
        } else {
          showScreen('home-screen');
          updateNavigation('home-screen');
        }
      } else {
        showScreen(screen);
        updateNavigation(screen);
      }
    });
  });

  // Booking form
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', handleBookingSubmit);
  }
}

function setupNavigation() {
  updateNavigation('home-screen');
}

function showScreen(screenId) {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  
  // Show target screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
    targetScreen.classList.add('fade-in');
    currentScreen = screenId;
    
    // Screen-specific setup
    if (screenId === 'booking-screen') {
      setupBookingScreen();
    }
  }
}

function updateNavigation(activeScreen) {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.screen === activeScreen) {
      item.classList.add('active');
    }
  });
}

function selectService(serviceKey) {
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
  updateNavigation('service-details-screen');
}

function createSubServiceElement(subService, index) {
  const div = document.createElement('div');
  div.className = 'sub-service-item';
  div.dataset.index = index;
  
  div.innerHTML = `
    <div class="sub-service-header">
      <h4 class="sub-service-name">${subService.name}</h4>
      <div class="sub-service-price">${subService.price}</div>
    </div>
    <div class="sub-service-duration">Duration: ${subService.duration}</div>
  `;
  
  div.addEventListener('click', function() {
    toggleSubService(this, subService);
  });
  
  return div;
}

function toggleSubService(element, subService) {
  const index = parseInt(element.dataset.index);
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
      serviceType: selectedService
    });
    element.classList.add('selected');
  }
  
  updateSelectedServicesList();
}

function updateSelectedServicesList() {
  const container = document.getElementById('selected-services-list');
  container.innerHTML = '';
  
  let totalEstimate = 0;
  
  selectedSubServices.forEach((service, index) => {
    const serviceElement = document.createElement('div');
    serviceElement.className = 'selected-service';
    serviceElement.innerHTML = `
      <div>
        <strong>${service.name}</strong><br>
        <small>${service.price}</small>
      </div>
      <button class="remove-service" onclick="removeSelectedService(${index})">×</button>
    `;
    container.appendChild(serviceElement);
    
    // Calculate rough estimate (taking lower bound of price range)
    const priceMatch = service.price.match(/₹(\d+)/);
    if (priceMatch) {
      totalEstimate += parseInt(priceMatch[1]);
    }
  });
  
  document.getElementById('total-price').textContent = `₹${totalEstimate}+`;
  
  // Show/hide proceed button
  const proceedButton = document.querySelector('.selected-services .btn');
  if (selectedSubServices.length > 0) {
    proceedButton.style.display = 'block';
  } else {
    proceedButton.style.display = 'none';
  }
}

function removeSelectedService(index) {
  // Remove from selected services
  const removedService = selectedSubServices[index];
  selectedSubServices.splice(index, 1);
  
  // Update UI
  const subServiceElements = document.querySelectorAll('.sub-service-item');
  subServiceElements.forEach(element => {
    if (parseInt(element.dataset.index) === removedService.index) {
      element.classList.remove('selected');
    }
  });
  
  updateSelectedServicesList();
}

function proceedToBooking() {
  if (selectedSubServices.length > 0) {
    showScreen('booking-screen');
    updateNavigation('booking-screen');
  }
}

function goBackFromBooking() {
  if (selectedService) {
    showScreen('service-details-screen');
    updateNavigation('service-details-screen');
  } else {
    showScreen('home-screen');
    updateNavigation('home-screen');
  }
}

function setupBookingScreen() {
  // Setup time slots
  const timeSlotsContainer = document.getElementById('time-slots');
  timeSlotsContainer.innerHTML = '';
  
  appData.timeSlots.forEach(slot => {
    const slotElement = document.createElement('div');
    slotElement.className = `time-slot ${slot.available ? '' : 'unavailable'}`;
    slotElement.textContent = slot.time;
    
    if (slot.available) {
      slotElement.addEventListener('click', function() {
        selectTimeSlot(this, slot.time);
      });
    }
    
    timeSlotsContainer.appendChild(slotElement);
  });
  
  // Update booking summary
  updateBookingSummary();
}

function selectTimeSlot(element, time) {
  // Remove previous selection
  document.querySelectorAll('.time-slot').forEach(slot => {
    slot.classList.remove('selected');
  });
  
  // Select new slot
  element.classList.add('selected');
  selectedTimeSlot = time;
}

function updateBookingSummary() {
  const summaryContainer = document.getElementById('booking-summary-details');
  summaryContainer.innerHTML = '';
  
  selectedSubServices.forEach(service => {
    const summaryItem = document.createElement('div');
    summaryItem.className = 'summary-item';
    summaryItem.innerHTML = `
      <span>${service.name}</span>
      <span>${service.price}</span>
    `;
    summaryContainer.appendChild(summaryItem);
  });
  
  // Add total estimate
  const totalItem = document.createElement('div');
  totalItem.className = 'summary-item';
  totalItem.style.borderTop = '1px solid var(--color-border)';
  totalItem.style.paddingTop = 'var(--space-8)';
  totalItem.style.marginTop = 'var(--space-8)';
  totalItem.style.fontWeight = 'bold';
  
  let totalEstimate = 0;
  selectedSubServices.forEach(service => {
    const priceMatch = service.price.match(/₹(\d+)/);
    if (priceMatch) {
      totalEstimate += parseInt(priceMatch[1]);
    }
  });
  
  totalItem.innerHTML = `
    <span>Estimated Total</span>
    <span>₹${totalEstimate}+</span>
  `;
  summaryContainer.appendChild(totalItem);
}

function setMinDate() {
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
    dateInput.value = tomorrow.toISOString().split('T')[0];
  }
}

function handleBookingSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const customerName = document.getElementById('customer-name').value;
  const customerPhone = document.getElementById('customer-phone').value;
  const customerAddress = document.getElementById('customer-address').value;
  const bookingDate = document.getElementById('booking-date').value;
  const specialInstructions = document.getElementById('special-instructions').value;
  
  // Validate required fields
  if (!customerName || !customerPhone || !customerAddress || !bookingDate || !selectedTimeSlot) {
    alert('Please fill in all required fields and select a time slot.');
    return;
  }
  
  // Validate phone number (basic validation)
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(customerPhone)) {
    alert('Please enter a valid 10-digit mobile number.');
    return;
  }
  
  // Create booking data
  bookingData = {
    customerName,
    customerPhone,
    customerAddress,
    bookingDate,
    timeSlot: selectedTimeSlot,
    services: selectedSubServices,
    specialInstructions,
    bookingId: generateBookingId(),
    status: 'pending',
    timestamp: new Date().toISOString()
  };
  
  // Show success modal
  showBookingConfirmation();
}

function generateBookingId() {
  return 'SC' + Date.now().toString().slice(-8);
}

function showBookingConfirmation() {
  const modal = document.getElementById('success-modal');
  const detailsContainer = document.getElementById('booking-confirmation-details');
  
  detailsContainer.innerHTML = `
    <div style="margin: var(--space-16) 0; padding: var(--space-16); background: var(--color-bg-1); border-radius: var(--radius-base);">
      <strong>Booking ID:</strong> ${bookingData.bookingId}<br><br>
      <strong>Date:</strong> ${new Date(bookingData.bookingDate).toLocaleDateString('en-IN')}<br>
      <strong>Time:</strong> ${bookingData.timeSlot}<br>
      <strong>Services:</strong> ${bookingData.services.length} service(s)<br><br>
      <strong>Contact:</strong> ${appData.companyInfo.phone}
    </div>
  `;
  
  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('success-modal').classList.add('hidden');
  
  // Reset form and go back to home
  document.getElementById('booking-form').reset();
  selectedSubServices = [];
  selectedService = null;
  selectedTimeSlot = null;
  
  showScreen('home-screen');
  updateNavigation('home-screen');
}

// Utility functions
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function formatTime(timeString) {
  return timeString;
}

// Handle back button for service details when coming from navigation
function handleServiceDetailsNavigation() {
  if (!selectedService) {
    // If no service selected, redirect to home
    showScreen('home-screen');
    updateNavigation('home-screen');
    return false;
  }
  return true;
}

// Handle booking navigation
function handleBookingNavigation() {
  if (selectedSubServices.length === 0) {
    // If no services selected, redirect appropriately
    if (selectedService) {
      showScreen('service-details-screen');
      updateNavigation('service-details-screen');
    } else {
      showScreen('home-screen');
      updateNavigation('home-screen');
    }
    return false;
  }
  return true;
}

// Mobile-specific touch interactions
if ('ontouchstart' in window) {
  // Add touch feedback for buttons and cards
  document.addEventListener('touchstart', function(e) {
    if (e.target.closest('.service-card, .sub-service-item, .time-slot, .contact-btn, .btn')) {
      e.target.style.transform = 'scale(0.98)';
    }
  });
  
  document.addEventListener('touchend', function(e) {
    if (e.target.closest('.service-card, .sub-service-item, .time-slot, .contact-btn, .btn')) {
      setTimeout(() => {
        e.target.style.transform = '';
      }, 150);
    }
  });
}

// Handle orientation change
window.addEventListener('orientationchange', function() {
  setTimeout(() => {
    window.scrollTo(0, 0);
  }, 500);
});

// Prevent zoom on input focus (mobile)
document.addEventListener('touchstart', function(e) {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
    e.target.style.fontSize = '16px';
  }
});

// Add loading states for buttons
function addLoadingState(button) {
  const originalText = button.textContent;
  button.textContent = 'Loading...';
  button.disabled = true;
  
  setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
  }, 2000);
}

// Error handling
window.addEventListener('error', function(e) {
  console.error('App Error:', e.error);
  // You could show a user-friendly error message here
});

// Online/offline detection
window.addEventListener('online', function() {
  console.log('App is online');
  // You could show a success message or sync data
});

window.addEventListener('offline', function() {
  console.log('App is offline');
  // You could show an offline message or cache data
});

// Smooth scrolling for better UX
function smoothScrollTo(element) {
  element.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

// Export functions for global access
window.showScreen = showScreen;
window.selectService = selectService;
window.proceedToBooking = proceedToBooking;
window.goBackFromBooking = goBackFromBooking;
window.removeSelectedService = removeSelectedService;
window.closeModal = closeModal;