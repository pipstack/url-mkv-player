document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('urlInput');
    const loadUrlBtn = document.getElementById('loadUrlBtn');
    const browseBtn = document.getElementById('browseBtn');
    const fileInput = document.getElementById('fileInput');
    const playerContainer = document.getElementById('playerContainer');
    const videoPlayer = document.getElementById('videoPlayer');
    const videoSourceLabel = document.getElementById('videoSourceLabel');
    const errorContainer = document.getElementById('errorContainer');
    const errorMessage = document.getElementById('errorMessage');

    // Handle "Browse Files" button click
    browseBtn.addEventListener('click', () => {
        fileInput.click();
    });

    // Handle File Selection
    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            playFile(file);
        }
    });

    // Handle "Load URL" button click
    loadUrlBtn.addEventListener('click', () => {
        const url = urlInput.value.trim();
        if (!url) return;

        if (url.startsWith('file:///')) {
            showError("Browser Security Restriction: Modern browsers (Chrome, Firefox, Safari) strictly block webpages from accessing local files via 'file:/// ' URLs for security reasons. \n\nPlease use the 'Browse Files' button to select and play your local file securely.");
        } else {
            // Assume it's a valid HTTP/HTTPS link
            playUrl(url);
        }
    });

    // Handle Enter key in input
    urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            loadUrlBtn.click();
        }
    });

    function playFile(file) {
        hideError();
        const objectUrl = URL.createObjectURL(file);

        // Update Label
        videoSourceLabel.textContent = `Playing local file: ${file.name}`;

        // Show Player
        playerContainer.classList.remove('hidden');
        // Small delay to allow CSS removing 'hidden' to apply before adding specific visible class for animation
        setTimeout(() => {
            playerContainer.classList.add('visible');
        }, 10);

        videoPlayer.src = objectUrl;

        // Attempt to play
        videoPlayer.play().catch(e => {
            console.warn("Autoplay failed or codec not supported:", e);
            if (e.name === 'NotSupportedError') {
                showError(`Error: The video format (${file.type || 'unknown'}) might not be supported by your browser.`);
            }
        });

        // Clean up object URL when video is done or unloaded to free memory
        // Ideally we'd do this when switching videos too
        videoPlayer.onloadstart = () => {
            // New video loading...
        };
    }

    function playUrl(url) {
        hideError();

        videoSourceLabel.textContent = `Playing stream: ${url}`;

        playerContainer.classList.remove('hidden');
        setTimeout(() => {
            playerContainer.classList.add('visible');
        }, 10);

        videoPlayer.src = url;
        videoPlayer.play().catch(e => {
            showError("Could not play video. The URL might be blocked by CORS policy or the format is unsupported.");
        });
    }

    function showError(msg) {
        errorMessage.innerText = msg;
        errorContainer.classList.remove('hidden');
        playerContainer.classList.remove('visible');
        // Hide player after animation roughly? Or just hide it immediately if meaningful.
        // Let's keep it simpler for now.
    }

    function hideError() {
        errorContainer.classList.add('hidden');
        errorMessage.innerText = '';
    }
});
