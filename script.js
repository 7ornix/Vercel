document.addEventListener('DOMContentLoaded', function() {
    const enterBtn = document.getElementById('enterBtn');
    const entranceScreen = document.getElementById('entranceScreen');
    const mainContent = document.getElementById('mainContent');
    const mobileWarning = document.getElementById('mobileWarning');
    const audioPlayer = document.getElementById('audio-player');

    // Detect mobile device
    function isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;
    }

    // Show warning on mobile
    if (isMobile()) {
        mobileWarning.style.display = 'block';
    }

    enterBtn.addEventListener('click', function() {
        // Fade out the entrance screen
        entranceScreen.classList.add('fade-out');

        // After the animation completes, hide entrance screen and show main content
        setTimeout(function() {
            entranceScreen.style.display = 'none';
            mainContent.style.display = 'flex';
            document.body.style.overflow = 'auto';

            // Start playing the audio
            if (audioPlayer) {
                audioPlayer.play().then(function() {
                    console.log('Audio is playing');
                }).catch(function(e) {
                    console.error('Error playing audio:', e);
                });
            }
        }, 800);
    });

    // Add keyboard support (Enter key)
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !entranceScreen.classList.contains('fade-out')) {
            enterBtn.click();
        }
    });

});

// Copy to clipboard function
function copyScript(codeId, button) {
    const codeElement = document.getElementById(codeId);
    const scriptCode = codeElement.textContent;
    
    navigator.clipboard.writeText(scriptCode).then(function() {
        const originalText = button.textContent;
        button.textContent = 'Copied! ♡';
        button.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        
        setTimeout(function() {
            button.textContent = originalText;
            button.style.background = 'linear-gradient(135deg, #ff69b4, #87ceeb)';
        }, 2000);
    }).catch(function(err) {
        console.error('Failed to copy: ', err);
        button.textContent = 'Failed to copy';
        setTimeout(function() {
            button.textContent = 'Copy ♡';
        }, 2000);
    });
}
