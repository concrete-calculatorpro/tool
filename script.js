// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Tab Switching
function switchTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });

    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    // Show selected tab content
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active class to clicked button
    const clickedButton = event.target;
    clickedButton.classList.add('active');

    // Hide results when switching tabs
    const results = document.getElementById('results');
    if (results) {
        results.classList.remove('show');
    }
}

// Helper function to display results
function displayResults(cubicYards, cubicFeet, cubicMeters, cost) {
    // Update result values
    document.getElementById('cubicYards').textContent = cubicYards.toFixed(2) + ' yd³';
    document.getElementById('cubicFeet').textContent = cubicFeet.toFixed(2) + ' ft³';
    document.getElementById('cubicMeters').textContent = cubicMeters.toFixed(2) + ' m³';
    document.getElementById('totalCost').textContent = '$' + cost.toFixed(2);

    // Show results section with animation
    const results = document.getElementById('results');
    if (results) {
        results.classList.add('show');
        results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Helper function to validate inputs
function validateInputs(inputs) {
    for (let input of inputs) {
        if (!input.value || parseFloat(input.value) <= 0) {
            alert('Please enter valid positive numbers for all fields.');
            input.focus();
            return false;
        }
    }
    return true;
}

// Concrete Slab Calculator
function calculateSlab() {
    const length = document.getElementById('slabLength');
    const width = document.getElementById('slabWidth');
    const thickness = document.getElementById('slabThickness');
    const price = document.getElementById('slabPrice');

    if (!validateInputs([length, width, thickness, price])) {
        return;
    }

    // Get values
    const lengthFt = parseFloat(length.value);
    const widthFt = parseFloat(width.value);
    const thicknessInch = parseFloat(thickness.value);
    const pricePerYard = parseFloat(price.value);

    // Calculate volume
    // Convert thickness from inches to feet
    const thicknessFt = thicknessInch / 12;
    
    // Calculate cubic feet
    const cubicFeet = lengthFt * widthFt * thicknessFt;
    
    // Convert to cubic yards (1 cubic yard = 27 cubic feet)
    const cubicYards = cubicFeet / 27;
    
    // Convert to cubic meters (1 cubic yard = 0.764555 cubic meters)
    const cubicMeters = cubicYards * 0.764555;
    
    // Calculate cost
    const totalCost = cubicYards * pricePerYard;

    // Display results
    displayResults(cubicYards, cubicFeet, cubicMeters, totalCost);
}

// Concrete Footing Calculator
function calculateFooting() {
    const length = document.getElementById('footingLength');
    const width = document.getElementById('footingWidth');
    const height = document.getElementById('footingHeight');
    const price = document.getElementById('footingPrice');

    if (!validateInputs([length, width, height, price])) {
        return;
    }

    // Get values
    const lengthFt = parseFloat(length.value);
    const widthFt = parseFloat(width.value);
    const heightFt = parseFloat(height.value);
    const pricePerYard = parseFloat(price.value);

    // Calculate volume in cubic feet
    const cubicFeet = lengthFt * widthFt * heightFt;
    
    // Convert to cubic yards
    const cubicYards = cubicFeet / 27;
    
    // Convert to cubic meters
    const cubicMeters = cubicYards * 0.764555;
    
    // Calculate cost
    const totalCost = cubicYards * pricePerYard;

    // Display results
    displayResults(cubicYards, cubicFeet, cubicMeters, totalCost);
}

// Concrete Column Calculator
function calculateColumn() {
    const diameter = document.getElementById('columnDiameter');
    const height = document.getElementById('columnHeight');
    const quantity = document.getElementById('columnQuantity');
    const price = document.getElementById('columnPrice');

    if (!validateInputs([diameter, height, quantity, price])) {
        return;
    }

    // Get values
    const diameterInch = parseFloat(diameter.value);
    const heightFt = parseFloat(height.value);
    const qty = parseFloat(quantity.value);
    const pricePerYard = parseFloat(price.value);

    // Convert diameter from inches to feet
    const diameterFt = diameterInch / 12;
    
    // Calculate radius in feet
    const radiusFt = diameterFt / 2;
    
    // Calculate volume using cylinder formula: V = π * r² * h
    const cubicFeetPerColumn = Math.PI * Math.pow(radiusFt, 2) * heightFt;
    
    // Multiply by quantity
    const cubicFeet = cubicFeetPerColumn * qty;
    
    // Convert to cubic yards
    const cubicYards = cubicFeet / 27;
    
    // Convert to cubic meters
    const cubicMeters = cubicYards * 0.764555;
    
    // Calculate cost
    const totalCost = cubicYards * pricePerYard;

    // Display results
    displayResults(cubicYards, cubicFeet, cubicMeters, totalCost);
}

// Concrete Wall Calculator
function calculateWall() {
    const length = document.getElementById('wallLength');
    const height = document.getElementById('wallHeight');
    const thickness = document.getElementById('wallThickness');
    const price = document.getElementById('wallPrice');

    if (!validateInputs([length, height, thickness, price])) {
        return;
    }

    // Get values
    const lengthFt = parseFloat(length.value);
    const heightFt = parseFloat(height.value);
    const thicknessInch = parseFloat(thickness.value);
    const pricePerYard = parseFloat(price.value);

    // Convert thickness from inches to feet
    const thicknessFt = thicknessInch / 12;
    
    // Calculate volume in cubic feet
    const cubicFeet = lengthFt * heightFt * thicknessFt;
    
    // Convert to cubic yards
    const cubicYards = cubicFeet / 27;
    
    // Convert to cubic meters
    const cubicMeters = cubicYards * 0.764555;
    
    // Calculate cost
    const totalCost = cubicYards * pricePerYard;

    // Display results
    displayResults(cubicYards, cubicFeet, cubicMeters, totalCost);
}

// Add enter key support for inputs
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="number"]');
    
    inputs.forEach(input => {
        input.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                
                // Determine which calculator is active and trigger calculation
                const activeTab = document.querySelector('.tab-content.active');
                if (activeTab) {
                    const tabId = activeTab.id;
                    switch(tabId) {
                        case 'slab':
                            calculateSlab();
                            break;
                        case 'footing':
                            calculateFooting();
                            break;
                        case 'column':
                            calculateColumn();
                            break;
                        case 'wall':
                            calculateWall();
                            break;
                    }
                }
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});


