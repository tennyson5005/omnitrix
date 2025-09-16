const toggle = document.getElementById('Switch');
const body = document.body;

// Check local storage on page load and apply the theme
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
} else {
  body.classList.remove('dark-mode');
}

// Add a click event listener to the button
toggle.addEventListener('click', () => {
   playSound();
  // Toggle the dark-mode class on the body
  body.classList.toggle('dark-mode');

  // Update local storage based on the current state
  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});


    const carousel = document.querySelector('.carousel-cards');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');

    // Get the width of a single card, including the gap (20px)
    const cardWidthWithGap = carousel.querySelector('.cartoon-card').offsetWidth + 20;

    nextBtn.addEventListener('click', () => {
        carousel.scrollBy({
            left: cardWidthWithGap,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        carousel.scrollBy({
            left: -cardWidthWithGap,
            behavior: 'smooth'
        });
    });
    
    const drop = document.querySelector('.dropdown');
    const dropcon = document.querySelector('.dropdown-content');
        dropcon.style.display='none';
          drop.addEventListener('click', () => {
            playSound();
            if(dropcon.style.display=='none'){
            dropcon.style.display='block';
          }else{
            dropcon.style.display='none';
          }
        });
     
        // Function to play the sound
function playSound() {
    // Create a new Audio object with the path to your sound file
    const audio = new Audio('/audio/Click Sound Effect_49.mp3'); 
    audio.play();
}

// Get all the <a> tags on the page
const allLinks = document.querySelectorAll('a');

// Loop through each <a> tag and add a click event listener
allLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        // Prevent the default link behavior (page navigation) for a moment
        // to ensure the sound plays before the page changes
        const href = link.getAttribute('href');
        if (href && href !== '#' && href !== '') {
            event.preventDefault();
            playSound();
            setTimeout(() => {
                window.location.href = href;
            }, 300); // 300ms delay to allow the sound to start
        } else {
            playSound();
        }
    });
});


document.getElementById("pf-circle").style.display = "none";
if (localStorage.getItem("sign_in") === "true") {
    document.getElementById("sign-ntb").style.display = "none";
    document.getElementById("pf-circle").style.display = "block";
    document.getElementById("sign-btn").style.display = "none";
}