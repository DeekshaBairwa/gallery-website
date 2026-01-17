/* ==========================================
   STEP 1: GET ALL THE ELEMENTS
   ========================================== */

// Get all images from the HTML
const allImages = document.querySelectorAll('.gallery-img');

// Get the control buttons
const leftButton = document.getElementById('leftBtn');    // Left arrow
const rightButton = document.getElementById('rightBtn');  // Right arrow
const menuButton = document.getElementById('menuBtn');    // Menu button
const innerButton = document.getElementById('innerBtn'); // Inner circle button
const homeButton = document.getElementById('homeBtn');    // Logo/Home button


/* ==========================================
   STEP 2: SET UP VARIABLES
   ========================================== */

// Keep track of which image is currently showing
// We start at 0 (means first image)
let currentImageIndex = 0;

// Total number of images we have
const totalImages = allImages.length;


/* ==========================================
   STEP 3: FUNCTION TO SHOW SPECIFIC IMAGE
   ========================================== */

// This function shows 5 images at once (center + 2 left + 2 right)
function showImage(index) {
    // Loop through all images
    allImages.forEach(function(img, i) {
        // Remove all position classes from all images
        img.classList.remove('active', 'left-1', 'left-2', 'right-1', 'right-2');
        
        // Calculate positions relative to current index
        let position = i - index;
        
        // Handle wrap-around (when we reach the end, continue from beginning)
        if (position > totalImages / 2) {
            position = position - totalImages;
        }
        if (position < -totalImages / 2) {
            position = position + totalImages;
        }
        
        // Assign classes based on position
        if (position === 0) {
            img.classList.add('active'); // Center image
        } else if (position === -1) {
            img.classList.add('left-1'); // One position to the left
        } else if (position === -2) {
            img.classList.add('left-2'); // Two positions to the left (half visible)
        } else if (position === 1) {
            img.classList.add('right-1'); // One position to the right
        } else if (position === 2) {
            img.classList.add('right-2'); // Two positions to the right (half visible)
        }
    });
}


/* ==========================================
   STEP 4: FUNCTION TO GO TO NEXT IMAGE
   ========================================== */

// This function moves to the next image
function goToNextImage() {
    // Increase the current index by 1
    currentImageIndex = currentImageIndex + 1;
    
    // If we go past the last image, go back to the first image
    if (currentImageIndex >= totalImages) {
        currentImageIndex = 0;
    }
    
    // Show the new current image
    showImage(currentImageIndex);
}


/* ==========================================
   STEP 5: FUNCTION TO GO TO PREVIOUS IMAGE
   ========================================== */

// This function moves to the previous image
function goToPreviousImage() {
    // Decrease the current index by 1
    currentImageIndex = currentImageIndex - 1;
    
    // If we go before the first image, go to the last image
    if (currentImageIndex < 0) {
        currentImageIndex = totalImages - 1;
    }
    
    // Show the new current image
    showImage(currentImageIndex);
}


/* ==========================================
   STEP 6: FUNCTION TO OPEN IMAGE DETAILS
   ========================================== */

// This function opens a new tab with image details
function openImageDetails() {
    // Get the current image element
    const currentImage = allImages[currentImageIndex];
    
    // Get data from the current image
    const imageName = currentImage.getAttribute('data-name');
    const imagePrice = currentImage.getAttribute('data-price');
    const imageUrl = currentImage.src;
    
    // Create HTML content for the new tab
    const detailsHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${imageName}</title>
            <style>
                /* Styling for the details page */
                body {
                    margin: 0;
                    padding: 0;
                    background-color: #000000;
                    color: #ffffff;
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                }
                
                .details-container {
                    text-align: center;
                    padding: 40px;
                    max-width: 600px;
                }
                
                .details-image {
                    width: 100%;
                    max-width: 400px;
                    height: auto;
                    border-radius: 8px;
                    margin-bottom: 30px;
                }
                
                .details-name {
                    font-size: 32px;
                    font-weight: bold;
                    margin-bottom: 15px;
                    letter-spacing: 1px;
                }
                
                .details-price {
                    font-size: 24px;
                    color: #888888;
                    margin-bottom: 30px;
                }
                
                .back-button {
                    padding: 12px 30px;
                    background-color: #ffffff;
                    color: #000000;
                    border: none;
                    border-radius: 25px;
                    font-size: 16px;
                    cursor: pointer;
                    transition: all 0.3s;
                }
                
                .back-button:hover {
                    background-color: #dddddd;
                }
            </style>
        </head>
        <body>
            <div class="details-container">
                <img src="${imageUrl}" alt="${imageName}" class="details-image">
                <h1 class="details-name">${imageName}</h1>
                <p class="details-price">${imagePrice}</p>
                <button class="back-button" onclick="window.close()">Close</button>
            </div>
        </body>
        </html>
    `;
    
    // Open a new tab
    const newTab = window.open('', '_blank');
    
    // Write the HTML content to the new tab
    newTab.document.write(detailsHTML);
    newTab.document.close();
}


/* ==========================================
   STEP 7: ADD CLICK EVENTS TO BUTTONS
   ========================================== */

// When RIGHT button is clicked, go to next image
rightButton.addEventListener('click', function() {
    goToNextImage();
});

// When LEFT button is clicked, go to previous image
leftButton.addEventListener('click', function() {
    goToPreviousImage();
});

// When MENU button is clicked (currently static)
menuButton.addEventListener('click', function() {
    // You can add menu functionality here later
    alert('Menu button clicked! (Currently static)');
});

// When INNER CIRCLE button is clicked, open details
innerButton.addEventListener('click', function() {
    openImageDetails();
});

// When HOME/LOGO button is clicked, go to first image
homeButton.addEventListener('click', function(event) {
    event.preventDefault(); // Prevent default link behavior
    currentImageIndex = 0;  // Go to first image
    showImage(currentImageIndex);
});


/* ==========================================
   STEP 8: ADD CLICK EVENTS TO IMAGES
   ========================================== */

// Add click event to each image
allImages.forEach(function(image, index) {
    image.addEventListener('click', function() {
        // Get the clicked image's position class
        const isActive = image.classList.contains('active');
        
        // If clicked image is already in center, open details
        if (isActive) {
            openImageDetails();
        } else {
            // If clicked image is NOT in center, move it to center
            currentImageIndex = index;
            showImage(currentImageIndex);
        }
    });
});

/* ==========================================
   STEP 9: KEYBOARD CONTROLS (BONUS)
   ========================================== */

// Allow keyboard arrow keys to navigate
document.addEventListener('keydown', function(event) {
    // If right arrow key is pressed
    if (event.key === 'ArrowRight') {
        goToNextImage();
    }
    
    // If left arrow key is pressed
    if (event.key === 'ArrowLeft') {
        goToPreviousImage();
    }
    
    // If Enter key is pressed, open details
    if (event.key === 'Enter') {
        openImageDetails();
    }
});


/* ==========================================
   STEP 10: AUTOMATIC IMAGE ROTATION (OPTIONAL)
   ========================================== */

// Uncomment the code below if you want images to automatically change every 5 seconds
/*
let autoRotateTimer;

function startAutoRotate() {
    autoRotateTimer = setInterval(function() {
        goToNextImage();
    }, 5000); // Change image every 5 seconds (5000 milliseconds)
}

function stopAutoRotate() {
    clearInterval(autoRotateTimer);
}

// Start automatic rotation when page loads
startAutoRotate();

// Stop auto-rotation when user clicks any button
leftButton.addEventListener('click', stopAutoRotate);
rightButton.addEventListener('click', stopAutoRotate);
innerButton.addEventListener('click', stopAutoRotate);
*/

/* ==========================================
   STEP 10.5: SCROLL NAVIGATION
   ========================================== */

// Variables to track scrolling
let scrollTimeout;
let lastScrollTime = 0;
let scrollAccumulator = 0;

// Scroll threshold - how much scroll needed to change image
const scrollThreshold = 40;

// Cooldown time between image changes (in milliseconds)
const scrollCooldown = 200;

// Add scroll event listener
window.addEventListener('wheel', function(event) {
    // Prevent default scroll behavior
    event.preventDefault();
    
    // Get current time
    const currentTime = Date.now();
    
    // Check if enough time has passed since last scroll (cooldown)
    if (currentTime - lastScrollTime < scrollCooldown) {
        return; // Exit if still in cooldown period
    }
    
    // Accumulate scroll delta (how much user scrolled)
    scrollAccumulator += event.deltaY;
    
    // Clear previous timeout
    clearTimeout(scrollTimeout);
    
    // Set timeout to reset accumulator if user stops scrolling
    scrollTimeout = setTimeout(function() {
        scrollAccumulator = 0;
    }, 150);
    
    // Check if accumulated scroll exceeds threshold
    if (Math.abs(scrollAccumulator) >= scrollThreshold) {
        // Determine direction
        if (scrollAccumulator > 0) {
            // Scrolling DOWN = move to NEXT image
            goToNextImage();
        } else {
            // Scrolling UP = move to PREVIOUS image
            goToPreviousImage();
        }
        
        // Update last scroll time
        lastScrollTime = currentTime;
        
        // Reset accumulator
        scrollAccumulator = 0;
    }
}, { passive: false }); // passive: false allows preventDefault()


// Optional: Add touch/swipe support for mobile devices
let touchStartY = 0;
let touchEndY = 0;

// When touch starts
document.addEventListener('touchstart', function(event) {
    touchStartY = event.touches[0].clientY;
}, { passive: true });

// When touch ends
document.addEventListener('touchend', function(event) {
    touchEndY = event.changedTouches[0].clientY;
    handleSwipe();
}, { passive: true });

// Handle swipe gesture
function handleSwipe() {
    const swipeDistance = touchStartY - touchEndY;
    const swipeThreshold = 50; // Minimum distance for a swipe
    
    if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance > 0) {
            // Swiped UP = move to NEXT image
            goToNextImage();
        } else {
            // Swiped DOWN = move to PREVIOUS image
            goToPreviousImage();
        }
    }
}
/* ==========================================
   STEP 11: INITIALIZE - SHOW FIRST IMAGE
   ========================================== */

// When the page loads, show the first image
showImage(currentImageIndex);

// Log message to console (for debugging)
console.log('Gallery initialized with', totalImages, 'images');