document.addEventListener('DOMContentLoaded', () => {
    // Get references to all necessary elements
    const feedbackModalOverlay = document.getElementById('FeedbacK-ModaL');
    const successModalOverlay = document.getElementById('SuccesS-ModaL');
    const closeFeedbackBtn = document.getElementById('ClosE-FeedbacK-btn');
    const closeSuccessBtn = document.getElementById('ClosE-SuccesS-btn'); 
    const submitBtn = document.getElementById('SubmiT-btn');
    const starRatingContainer = document.getElementById('StaR-RatinG');
    const stars = starRatingContainer.querySelectorAll('.StaR');
    const ratingEmojiSpan = document.getElementById('RatinG-EmojI');

    let userRating = 0; // Stores the user's selected rating

    // Map ratings to your own image URLs (GIF or PNG)
    const ratingImages = {
    1: 'giffolder/s1.gif',
    2: 'giffolder/s2.gif',
    3: 'giffolder/s3.gif',
    4: 'giffolder/s4.gif',
    5: 'giffolder/s5.gif',
};

    // Function to show a modal by adding the "show-modal" class
    const showModal = (modal) => {
        modal.classList.add('ShoW-ModaL');
    };

    // Function to hide a modal by removing the "show-modal" class
    const hideModal = (modal) => {
        modal.classList.remove('ShoW-ModaL');
    };

    // Event listener to close the feedback modal
    closeFeedbackBtn.addEventListener('click', () => {
        hideModal(feedbackModalOverlay);
        // Optional: reset form fields and visuals here if needed
        document.getElementById('FeedbacK-TexT').value = '';
        resetStars();
        ratingEmojiSpan.innerHTML = ''; // Use innerHTML for images
    });

    // New: Event listener to close the success modal
    closeSuccessBtn.addEventListener('click', () => {
        hideModal(successModalOverlay);
    });

    // Star rating event listeners
    starRatingContainer.addEventListener('mouseover', (e) => {
        const hoveredStar = e.target.closest('.StaR');
        if (hoveredStar) {
            const rating = parseInt(hoveredStar.dataset.rating);
            // This function handles the hover effect, but not the image display
            handleStarHover(rating);
        }
    });

    starRatingContainer.addEventListener('mouseout', () => {
        // After mouse leaves, return to the user's selected rating
        updateStars(userRating);
    });

    starRatingContainer.addEventListener('click', (e) => {
        const clickedStar = e.target.closest('.StaR');
        if (clickedStar) {
            userRating = parseInt(clickedStar.dataset.rating);
            // This function makes the change permanent and displays the image
            updateStars(userRating);
            updateImage(userRating);
            console.log(`User selected a rating of: ${userRating} stars`);
        }
    });

    // Submit feedback event listener
    submitBtn.addEventListener('click', () => {
        const feedbackText = document.getElementById('FeedbacK-TexT').value;

        const feedbackData = {
            rating: userRating,
            comment: feedbackText,
        };
        console.log('Feedback Submitted:', feedbackData);

        // Hide the feedback modal
        hideModal(feedbackModalOverlay);
        // Show the success modal
        showModal(successModalOverlay);
    });

    // Helper functions
    const resetStars = () => {
        stars.forEach(star => star.classList.remove('selected'));
        userRating = 0;
    };

    // This function only updates the star colors
    const updateStars = (rating) => {
        stars.forEach(star => {
            if (parseInt(star.dataset.rating) <= rating) {
                star.classList.add('selected');
            } else {
                star.classList.remove('selected');
            }
        });
    };

// This function only updates the image display
    const updateImage = (rating) => {
        const imageUrl = ratingImages[rating];
        if (imageUrl) {
            ratingEmojiSpan.innerHTML =`<img src="${imageUrl}" alt="Rating" style="width: 160px; height: 160px;" class="mx-auto">`;
        } else {
            ratingEmojiSpan.innerHTML = '';
        }
    }

    // This function handles the hover effect
    const handleStarHover = (rating) => {
        stars.forEach(star => {
            if (parseInt(star.dataset.rating) <= rating) {
                star.classList.add('selected');
            } else {
                star.classList.remove('selected');
            }
        });
    };
});