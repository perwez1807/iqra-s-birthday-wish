document.addEventListener('DOMContentLoaded', () => {
    // --- Utility Functions ---

    const resetCakeStageImages = () => {
        const imageIds = ['table-img', 'light-img', 'blow-img', 'cut-cake-img'];
        imageIds.forEach(id => {
            document.getElementById(id).classList.remove('visible');
        });
    };

    const updateButtonVisibility = (nextBtnContainerId, currentBtnContainerId) => {
        const nextBtnContainer = document.getElementById(nextBtnContainerId);
        const currentBtnContainer = currentBtnContainerId ? document.getElementById(currentBtnContainerId) : null;

        if (currentBtnContainer) {
            currentBtnContainer.classList.remove('visible');
        }

        if (nextBtnContainer) {
            setTimeout(() => {
                nextBtnContainer.classList.add('visible');
            }, 500);
        }
    };

    const placeFixedBalloons = () => {
        const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
        const colors = ['blue', 'red', 'yellow'];
        const container = document.getElementById('balloons-container');
        
        container.innerHTML = ''; 

        for (let i = 0; i < 4; i++) {
            const balloon = document.createElement('img');
            const color = colors[i % colors.length];
            const positionClass = `balloon-${positions[i]}`;
            
            balloon.src = `balloon_${color}.png`;
            balloon.alt = `${color} balloon`;
            balloon.classList.add('balloon', positionClass, 'visible'); 
            
            container.appendChild(balloon);
        }
    };

    const startCelebrationAnimation = () => {
        const ribbonContainer = document.getElementById('ribbon-effect');
        ribbonContainer.innerHTML = ''; 

        const colors = ['#ff69b4', '#007bff', '#ffff00', '#ff0000', '#00ff00', '#ff00ff']; 
        const count = 150; 
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight * 0.45; 
        

        for (let i = 0; i < count; i++) {
            const ribbon = document.createElement('div');
            ribbon.classList.add('ribbon');
            ribbon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            ribbon.style.left = `${centerX}px`;
            ribbon.style.top = `${centerY}px`;

            const endX = Math.random() * window.innerWidth * 2 - window.innerWidth / 2;
            const endY = Math.random() * window.innerHeight * 2 - window.innerHeight / 2;
            
            ribbon.style.setProperty('--end-x', `${endX}px`);
            ribbon.style.setProperty('--end-y', `${endY}px`);
            ribbon.style.animationDuration = `${1.5 + Math.random() * 1.5}s`;
            ribbon.style.animationDelay = `${Math.random() * 0.5}s`;
            
            ribbonContainer.appendChild(ribbon);
        }
    };

    // --- Story Flow Control ---

    const greetingScreen = document.getElementById('greeting-screen');
    const greetingText = document.getElementById('greeting-text');
    
    greetingText.style.opacity = 1; 

    setTimeout(() => {
        greetingScreen.style.opacity = 0;
        
        setTimeout(() => {
            greetingScreen.classList.remove('active');
            document.getElementById('main-content-screen').classList.add('active');
            
            document.getElementById('envelope-img').classList.add('visible');
            document.getElementById('stage-2-buttons').classList.add('visible');
        }, 500); 
    }, 1500); 

    document.getElementById('open-envelope-btn').addEventListener('click', () => {
        document.getElementById('envelope-img').classList.remove('visible');
        
        const cardImg = document.getElementById('card-img');
        cardImg.classList.remove('slide-up'); 
        cardImg.offsetHeight; 
        cardImg.classList.add('slide-up'); 
        cardImg.classList.add('visible');

        updateButtonVisibility('stage-3-buttons', 'stage-2-buttons');
    });

    document.getElementById('celebrate-btn').addEventListener('click', () => {
        document.getElementById('card-img').classList.remove('visible', 'slide-up');
        
        updateButtonVisibility('stage-4-buttons', 'stage-3-buttons');
    });

    // 4. Lights Up (Dynamic Colored Bulbs)
    document.getElementById('lights-up-btn').addEventListener('click', () => {
        document.getElementById('main-content-screen').classList.remove('black-bg');
        document.getElementById('main-content-screen').classList.add('white-bg');
        
        // Hide the old disco light effect
        document.getElementById('disco-light-effect').classList.remove('active'); 

        // NEW: Activate and populate the bulb effect
        const bulbEffectContainer = document.getElementById('bulb-effect');
        bulbEffectContainer.classList.add('active');
        bulbEffectContainer.innerHTML = ''; // Clear any previous bulbs

        const bulbColors = ['blue', 'green', 'orange', 'pink', 'red', 'yellow'];
        bulbColors.forEach((color, index) => {
            const bulb = document.createElement('img');
            bulb.src = `bulb_${color}.png`; // Use your provided filenames
            bulb.alt = `${color} bulb`;
            bulb.classList.add('color-bulb');
            bulb.style.animationDelay = `${index * 0.2}s`; // Stagger the animation
            bulbEffectContainer.appendChild(bulb);
        });

        updateButtonVisibility('stage-5-buttons', 'stage-4-buttons');
    });

    document.getElementById('decorate-btn').addEventListener('click', () => {
        document.getElementById('banner-img').classList.add('visible'); 
        placeFixedBalloons(); 

        updateButtonVisibility('stage-6-buttons', 'stage-5-buttons');
    });

    document.getElementById('open-cake-btn').addEventListener('click', () => {
        resetCakeStageImages(); 
        document.getElementById('table-img').classList.add('visible');
        
        updateButtonVisibility('stage-7-buttons', 'stage-6-buttons');
    });

    document.getElementById('light-candle-btn').addEventListener('click', () => {
        resetCakeStageImages(); 
        document.getElementById('light-img').classList.add('visible'); 
        
        updateButtonVisibility('stage-8-buttons', 'stage-7-buttons');
    });

    document.getElementById('blow-candle-btn').addEventListener('click', () => {
        resetCakeStageImages(); 
        document.getElementById('blow-img').classList.add('visible'); 
        
        updateButtonVisibility('stage-9-buttons', 'stage-8-buttons');
    });

    document.getElementById('cut-cake-btn').addEventListener('click', () => {
        resetCakeStageImages(); 
        document.getElementById('cut-cake-img').classList.add('visible'); 
        
        document.getElementById('birthday-music').play();
        startCelebrationAnimation(); 
        
        updateButtonVisibility('stage-10-buttons', 'stage-9-buttons');
    });

    document.getElementById('stop-music-btn').addEventListener('click', () => {
        document.getElementById('birthday-music').pause();
        document.getElementById('birthday-music').currentTime = 0; 
        document.getElementById('stage-10-buttons').classList.remove('visible');
    });
});