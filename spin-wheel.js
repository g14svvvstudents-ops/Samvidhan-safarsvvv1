// Spin Wheel Game Script
// Topics for the wheel
const wheelTopics = [
    'Preamble',
    'Rights',
    'Duties',
    'DPSP',
    'President',
    'Judiciary',
    'Secularism',
    'Equality'
];

// Indian flag colors for segments
const wheelColors = [
    '#FF9933', // Saffron
    '#FFFFFF', // White
    '#138808', // Green
    '#FF9933', // Saffron
    '#FFFFFF', // White
    '#138808', // Green
    '#FF9933', // Saffron
    '#FFFFFF'  // White
];

// Text colors for contrast
const textColors = [
    '#FFFFFF', // White text on Saffron
    '#1a237e', // Dark text on White
    '#FFFFFF', // White text on Green
    '#FFFFFF', // White text on Saffron
    '#1a237e', // Dark text on White
    '#FFFFFF', // White text on Green
    '#FFFFFF', // White text on Saffron
    '#1a237e'  // Dark text on White
];

// Wheel state
let wheelCanvasSpinGame = null;
let wheelContextSpinGame = null;
let wheelRotationSpinGame = 0;
let wheelIsSpinningSpinGame = false;

// Initialize the wheel
function initializeWheelSpinGame() {
    wheelCanvasSpinGame = document.getElementById('wheelCanvas');
    wheelContextSpinGame = wheelCanvasSpinGame.getContext('2d');
    
    // Set canvas size
    const size = Math.min(window.innerWidth * 0.8, 400);
    wheelCanvasSpinGame.width = size;
    wheelCanvasSpinGame.height = size;
    
    // Draw the wheel
    drawWheelSpinGame();
    
    // Add event listeners
    document.getElementById('spinBtn').addEventListener('click', spinTheWheelSpinGame);
}

// Draw the wheel
function drawWheelSpinGame() {
    const canvas = wheelCanvasSpinGame;
    const ctx = wheelContextSpinGame;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) / 2 - 10;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw segments
    const sliceAngle = (2 * Math.PI) / wheelTopics.length;
    
    for (let i = 0; i < wheelTopics.length; i++) {
        const startAngle = wheelRotationSpinGame + i * sliceAngle;
        const endAngle = wheelRotationSpinGame + (i + 1) * sliceAngle;
        
        // Draw segment
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.lineTo(centerX, centerY);
        ctx.fillStyle = wheelColors[i];
        ctx.fill();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw text
        const textAngle = startAngle + sliceAngle / 2;
        const textX = centerX + Math.cos(textAngle) * (radius * 0.7);
        const textY = centerY + Math.sin(textAngle) * (radius * 0.7);
        
        ctx.save();
        ctx.translate(textX, textY);
        ctx.rotate(textAngle + Math.PI / 2);
        ctx.fillStyle = textColors[i];
        ctx.font = 'bold 14px Poppins';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(wheelTopics[i], 0, 0);
        ctx.restore();
    }
    
    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
    ctx.fillStyle = '#1a237e';
    ctx.fill();
    ctx.strokeStyle = '#FF9933';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Draw border
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#1a237e';
    ctx.lineWidth = 3;
    ctx.stroke();
}

// Spin the wheel
function spinTheWheelSpinGame() {
    if (wheelIsSpinningSpinGame) return;
    
    wheelIsSpinningSpinGame = true;
    const spinBtn = document.getElementById('spinBtn');
    spinBtn.disabled = true;
    spinBtn.textContent = 'SPINNING...';
    
    // Generate random spin
    const minRotations = 5;
    const randomDegrees = Math.random() * 360;
    const totalDegrees = minRotations * 360 + randomDegrees;
    const endRotation = (wheelRotationSpinGame + (totalDegrees * Math.PI / 180)) % (2 * Math.PI);
    
    // Animate spin
    const startTime = Date.now();
    const spinDuration = 4000; // 4 seconds
    
    function animateSpinSpinGame() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / spinDuration, 1);
        
        // Cubic-bezier easing: (0.1, 0, 0.2, 1)
        const easeProgress = cubicBezierSpinGame(progress, 0.1, 0, 0.2, 1);
        
        // Interpolate rotation
        wheelRotationSpinGame = (wheelRotationSpinGame % (2 * Math.PI)) + (easeProgress * (totalDegrees * Math.PI / 180));
        
        // Redraw wheel
        drawWheelSpinGame();
        
        if (progress < 1) {
            requestAnimationFrame(animateSpinSpinGame);
        } else {
            // Spin complete
            wheelIsSpinningSpinGame = false;
            spinBtn.disabled = false;
            spinBtn.textContent = 'SPIN';
            
            // Calculate selected topic
            const selectedTopic = getSelectedTopicSpinGame();
            
            // Redirect after short delay
            setTimeout(() => {
                window.location.href = `details.html?topic=${encodeURIComponent(selectedTopic)}`;
            }, 500);
        }
    }
    
    animateSpinSpinGame();
}

// Cubic bezier easing function
function cubicBezierSpinGame(t, p0, p1, p2, p3) {
    const mt = 1 - t;
    return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
}

// Get the selected topic (topic that's at the pointer position)
function getSelectedTopicSpinGame() {
    // The pointer is at the top (angle 0)
    // Normalize rotation to 0-2π
    let normalizedRotation = wheelRotationSpinGame % (2 * Math.PI);
    if (normalizedRotation < 0) {
        normalizedRotation += 2 * Math.PI;
    }
    
    // Calculate segment size
    const sliceAngle = (2 * Math.PI) / wheelTopics.length;
    
    // Find which segment is at the pointer
    const pointerAngle = 0; // Pointer is at top
    const adjustedAngle = (pointerAngle - normalizedRotation + 2 * Math.PI) % (2 * Math.PI);
    const selectedIndex = Math.floor(adjustedAngle / sliceAngle) % wheelTopics.length;
    
    return wheelTopics[selectedIndex];
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWheelSpinGame);
} else {
    initializeWheelSpinGame();
}

// Redraw on window resize
window.addEventListener('resize', function() {
    if (wheelCanvasSpinGame) {
        const size = Math.min(window.innerWidth * 0.8, 400);
        wheelCanvasSpinGame.width = size;
        wheelCanvasSpinGame.height = size;
        drawWheelSpinGame();
    }
});
