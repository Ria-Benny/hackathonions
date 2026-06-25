/* JS INTERACTION: DENMARK FIFA FAN ZONE */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Interactive Elements
    setupCardFlipping();
    setupConfetti();
    setupDecibelMeter();
    setupReactions();
    setupCommentForm();
});

// ==========================================
// 1. LEGENDS CARD FLIPPING
// ==========================================
function setupCardFlipping() {
    const cards = document.querySelectorAll('.legend-card-container');
    
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            // If the user clicked the close/back button, we still want to flip it back.
            // Avoid issues if clicking buttons inside the back card.
            if (e.target.classList.contains('card-back-btn')) {
                e.stopPropagation();
                card.classList.remove('flipped');
                return;
            }
            
            // Toggle flipped state
            card.classList.toggle('flipped');
        });
    });
}

// ==========================================
// 2. STADIUM CHEER AUDIO SYNTHESIZER
// ==========================================
let audioCtx = null;

function playStadiumCheer() {
    // Lazy initialize Web Audio API
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    // Resume context if suspended (browser security policies)
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const duration = 2.5; // duration of cheer in seconds
    const sampleRate = audioCtx.sampleRate;
    const bufferSize = sampleRate * duration;
    
    // Create an audio buffer for the white noise
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    // Fill buffer with random noise (white noise)
    for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
    }
    
    // Create noise source node
    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    
    // Create filters to shape the noise into a "crowd roar" (stadium sound)
    const lowpassFilter = audioCtx.createBiquadFilter();
    lowpassFilter.type = 'lowpass';
    lowpassFilter.frequency.setValueAtTime(400, audioCtx.currentTime); // low rumble
    
    const bandpassFilter = audioCtx.createBiquadFilter();
    bandpassFilter.type = 'bandpass';
    bandpassFilter.frequency.setValueAtTime(350, audioCtx.currentTime);
    bandpassFilter.Q.setValueAtTime(1.0, audioCtx.currentTime);
    
    // Create gain node for envelope control
    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    
    // Envelope: slow rise (stadium roar swells) and natural decay
    gainNode.gain.linearRampToValueAtTime(0.4, audioCtx.currentTime + 0.5); // swell in 0.5s
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration); // fade out
    
    // Connect nodes
    whiteNoise.connect(lowpassFilter);
    lowpassFilter.connect(bandpassFilter);
    bandpassFilter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    // Play sound
    whiteNoise.start();
    whiteNoise.stop(audioCtx.currentTime + duration);
    
    // Synthesize a quick rhythmic base drum (stadium drum)
    playStadiumDrum(audioCtx.currentTime + 0.1);
    playStadiumDrum(audioCtx.currentTime + 0.5);
    playStadiumDrum(audioCtx.currentTime + 0.9);
}

function playStadiumDrum(time) {
    if (!audioCtx) return;
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(65, time); // very low bass frequency
    osc.frequency.exponentialRampToValueAtTime(1, time + 0.3); // bend pitch down
    
    gain.gain.setValueAtTime(0.6, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(time);
    osc.stop(time + 0.35);
}

// ==========================================
// 3. CONFETTI GENERATOR (RED & WHITE)
// ==========================================
let canvas, ctx;
let particles = [];
let animationId = null;

function setupConfetti() {
    canvas = document.getElementById('confetti-canvas');
    ctx = canvas.getContext('2d');
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class ConfettiParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = -20 - Math.random() * 50;
        this.size = Math.random() * 6 + 4;
        this.color = Math.random() > 0.5 ? '#C60C30' : '#FFFFFF'; // Denmark Flag Colors
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 5 + 3;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 4 - 2;
    }
    
    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 30) * 0.5; // sway back and forth
        this.rotation += this.rotationSpeed;
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        
        // Draw rectangle
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function triggerConfettiBurst() {
    // Add 100 particles
    for (let i = 0; i < 120; i++) {
        particles.push(new ConfettiParticle());
    }
    
    // Start animation loop if not already running
    if (!animationId) {
        animateParticles();
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Filter out off-screen particles
    particles = particles.filter(p => p.y < canvas.height && p.x > -50 && p.x < canvas.width + 50);
    
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    
    if (particles.length > 0) {
        animationId = requestAnimationFrame(animateParticles);
    } else {
        animationId = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

// ==========================================
// 4. FAN DECIBEL METER & CHEER BUTTON
// ==========================================
let decibelLevel = 15; // Starting decibel level (stadium base hum)
const maxDecibel = 100;
const decayRate = 0.5; // how fast the cheer indicator drops

function setupDecibelMeter() {
    const cheerBtn = document.getElementById('cheer-btn');
    const meterBar = document.getElementById('cheer-meter-bar');
    
    // Click action
    cheerBtn.addEventListener('click', () => {
        // Boost meter
        decibelLevel = Math.min(decibelLevel + 25, maxDecibel);
        meterBar.style.width = `${decibelLevel}%`;
        
        // Visual indicator pulse
        meterBar.classList.add('pulse-glow');
        setTimeout(() => meterBar.classList.remove('pulse-glow'), 300);
        
        // Trigger confetti & sound effects
        triggerConfettiBurst();
        playStadiumCheer();
    });
    
    // Natural decibel decay loop
    setInterval(() => {
        if (decibelLevel > 15) {
            decibelLevel = Math.max(decibelLevel - decayRate, 15);
            meterBar.style.width = `${decibelLevel}%`;
        }
    }, 100);
}

// ==========================================
// 5. FLOATING EMOJI REACTIONS
// ==========================================
function setupReactions() {
    const reactionTriggers = document.querySelectorAll('.reaction-trigger');
    
    reactionTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            const emoji = trigger.getAttribute('data-emoji');
            
            // Create multiple floating emojis for maximum energetic effect
            for (let i = 0; i < 4; i++) {
                setTimeout(() => {
                    createFloatingEmoji(emoji, e.clientX);
                }, i * 150);
            }
        });
    });
}

function createFloatingEmoji(emoji, clickX) {
    const element = document.createElement('div');
    element.classList.add('floating-emoji');
    element.innerText = emoji;
    
    // Position randomly around the click spot, or near the bottom center if click is off-screen
    const startX = clickX ? (clickX + (Math.random() * 60 - 30)) : (window.innerWidth / 2 + (Math.random() * 200 - 100));
    element.style.left = `${startX}px`;
    
    // Random sway rotation
    const rotation = Math.random() * 120 - 60;
    element.style.setProperty('--rotation', `${rotation}deg`);
    
    // Random size variation
    const scale = 0.6 + Math.random() * 0.8;
    element.style.transform = `scale(${scale})`;
    
    document.body.appendChild(element);
    
    // Remove element after animation completes
    setTimeout(() => {
        element.remove();
    }, 3000);
}

// ==========================================
// 6. COMMENTS SUBMISSION & UPVOTES
// ==========================================
function setupCommentForm() {
    const form = document.getElementById('comment-form');
    const submitBtn = document.getElementById('submit-comment-btn');
    const feed = document.getElementById('comments-feed');
    
    submitBtn.addEventListener('click', () => {
        const usernameInput = document.getElementById('username');
        const textInput = document.getElementById('comment-text');
        
        const username = usernameInput.value.trim();
        const text = textInput.value.trim();
        
        // Validation
        if (!username || !text) {
            return;
        }
        
        // Add to DOM
        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment-bubble glass-panel fade-in';
        
        commentDiv.innerHTML = `
            <div class="comment-header">
                <span class="comment-author">${escapeHtml(username)}</span>
                <span class="comment-time">Just now</span>
            </div>
            <p class="comment-body">${escapeHtml(text)}</p>
            <div class="comment-actions">
                <button class="upvote-btn" onclick="upvoteComment(this)">
                    <span class="upvote-icon">❤️</span>
                    <span class="upvote-count">0</span>
                </button>
            </div>
        `;
        
        // Prepend comment to feed
        feed.insertBefore(commentDiv, feed.firstChild);
        
        // Scroll feed to top
        feed.scrollTop = 0;
        
        // Trigger floating celebratory emojis!
        createFloatingEmoji('🇩🇰');
        createFloatingEmoji('⚽');
        
        // Reset form inputs
        usernameInput.value = '';
        textInput.value = '';
    });
}

// Global scope helper for comment upvotes
window.upvoteComment = function(button) {
    const isLiked = button.classList.contains('liked');
    const countSpan = button.querySelector('.upvote-count');
    let currentCount = parseInt(countSpan.textContent, 10);
    
    if (isLiked) {
        button.classList.remove('liked');
        currentCount = Math.max(0, currentCount - 1);
    } else {
        button.classList.add('liked');
        currentCount += 1;
        
        // Play subtle drum bump sound when liking
        if (audioCtx) {
            playStadiumDrum(audioCtx.currentTime);
        }
    }
    
    countSpan.textContent = currentCount;
};

// Helper: Escape HTML to prevent basic XSS
function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
