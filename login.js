// --- Dynamic Background Particles ---
const particlesContainer = document.getElementById('particles');

function createParticles() {
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        // Random horizontal position
        particle.style.left = `${Math.random() * 100}%`;
        // Initial vertical positioning
        particle.style.top = `${Math.random() * 100}%`;
        
        // Randomize speed and delays
        particle.style.animationDuration = `${Math.random() * 8 + 8}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        // Slightly random size to add depth
        const scale = Math.random() * 0.8 + 0.4;
        particle.style.width = `${4 * scale}px`;
        particle.style.height = `${4 * scale}px`;

        particlesContainer.appendChild(particle);
    }
}

// Initialize particles on load
createParticles();


// --- Tab Switching Logic ---
function switchTab(tab) {
    // Reset all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.login-form').forEach(form => form.classList.remove('active'));

    // Activate selected tab
    if (tab === 'email') {
        document.getElementById('tabEmail').classList.add('active');
        document.getElementById('emailForm').classList.add('active');
        // Optional: clear inputs
        document.getElementById('emailPassword').value = '';
    } else {
        document.getElementById('tabMobile').classList.add('active');
        document.getElementById('mobileForm').classList.add('active');
        // Optional: clear inputs
        document.getElementById('mobilePassword').value = '';
    }
}


// --- Password Visibility Toggle ---
function togglePassword(inputId, iconSpan) {
    const input = document.getElementById(inputId);
    const icon = iconSpan.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
        iconSpan.style.color = 'var(--neon-green)';
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
        iconSpan.style.color = 'var(--text-secondary)';
    }
}


// --- Authentication Logic ---
function handleLogin(event, type) {
    event.preventDefault(); // Prevent default form submission
    
    // Valid DB Configured Credentials
    const validEmails = ['sendhur2008@gmail.com'];
    const validMobiles = ['8807701814', '9003244034'];
    const validPassword = 'onion2';
    
    let isSuccess = false;

    // Check credentials based on active mode
    if (type === 'email') {
        const email = document.getElementById('emailInput').value.trim();
        const pass = document.getElementById('emailPassword').value;
        if (validEmails.includes(email) && pass === validPassword) {
            isSuccess = true;
        }
    } else {
        const mobile = document.getElementById('mobileInput').value.trim();
        const pass = document.getElementById('mobilePassword').value;
        if (validMobiles.includes(mobile) && pass === validPassword) {
            isSuccess = true;
        }
    }

    // Process Result
    if (isSuccess) {
        // If login successful, redirect to main dashboard
        window.location.href = 'index.html';
    } else {
        // Pop error style
        showErrorPopup();
        
        // Shake form indicating error
        const activeForm = document.querySelector('.login-form.active');
        activeForm.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(0)' }
        ], { duration: 400, easing: 'ease-in-out' });
    }
}


// --- Error Popup Handling ---
const errorPopup = document.getElementById('errorPopup');
let popupTimeout;

function showErrorPopup() {
    errorPopup.classList.add('show');
    
    // Clear existing timeout if trying again rapidly
    if (popupTimeout) {
        clearTimeout(popupTimeout);
    }
    
    // Auto collapse after 5 seconds
    popupTimeout = setTimeout(() => {
        closePopup();
    }, 5000);
}

function closePopup() {
    errorPopup.classList.remove('show');
}
