const jokeImage = document.getElementById('joke-image');
const newJokeBtn = document.getElementById('new-joke-btn');

const API_URL = 'https://candaan-api.vercel.app/api/image/random';

async function fetchNewJokeImage() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        if (data.status === 200 && data.data && data.data.url) {
            jokeImage.src = data.data.url;
            jokeImage.alt = "A random joke image";
        } else {
            console.error('API response is not in the expected format:', data);
            jokeImage.alt = "Failed to load image.";
            jokeImage.src = ""; // Clear image if response is bad
        }
    } catch (error) {
        console.error('Error fetching the joke image:', error);
        jokeImage.alt = "Failed to load image. Please try again.";
        jokeImage.src = ""; // Clear image on network error
    }
}

// Initial image load
fetchNewJokeImage();

// Event listener for the button click
newJokeBtn.addEventListener('click', fetchNewJokeImage);