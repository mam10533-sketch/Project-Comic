// Initialize the Animate On Scroll library
AOS.init();

// --- Scene 4 Functionality ---

// Get the button and image elements for Scene 4 by their IDs
const scene4Button = document.getElementById('scene4-btn');
const scene4Image = document.getElementById('scene4-img');

// Add an event listener to the button. When it's clicked, the function will run.
scene4Button.addEventListener('click', function() {
    // Change the 'src' (source) attribute of the image to CompositedAngry.jpg
    scene4Image.src = 'CompositedAngry.jpg';
});


// --- Scene 6 Functionality ---

// Get the button and image elements for Scene 6 by their IDs
const scene6Button = document.getElementById('scene6-btn');
const scene6Image = document.getElementById('scene6-img');

// Add an event listener to the button for Scene 6
scene6Button.addEventListener('click', function() {
    // Change the 'src' (source) attribute of the image to Peace.png
    scene6Image.src = 'Peace.png';
});

