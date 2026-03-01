// BrainZap Website JavaScript

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Category filter functionality (if needed later)
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
  card.addEventListener('click', function() {
    const category = this.getAttribute('data-category');
    filterVideosByCategory(category);
  });
});

function filterVideosByCategory(category) {
  const videoCards = document.querySelectorAll('.video-card');
  videoCards.forEach(card => {
    const videoCategory = card.querySelector('.video-category').textContent;
    if (category === 'all' || videoCategory === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      entry.target.classList.add('animated');
      
      // Add extra bounce effect for category cards
      if (entry.target.classList.contains('category-card')) {
        entry.target.style.animation = 'slideInUp 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) both';
      }
    }
  });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.category-card, .stat-card, .feature-item').forEach(el => {
  observer.observe(el);
});

// Create sparkle effect on mouse move
function createSparkle(e) {
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';
  sparkle.style.left = e.pageX + 'px';
  sparkle.style.top = e.pageY + 'px';
  sparkle.style.position = 'absolute';
  sparkle.style.width = '4px';
  sparkle.style.height = '4px';
  sparkle.style.borderRadius = '50%';
  sparkle.style.background = `linear-gradient(135deg, #ff4d6d, #9b5de5)`;
  sparkle.style.pointerEvents = 'none';
  sparkle.style.zIndex = '9999';
  sparkle.style.animation = 'sparkleFloat 1s ease-out forwards';
  
  document.body.appendChild(sparkle);
  
  setTimeout(() => {
    sparkle.remove();
  }, 1000);
}

// Add sparkle CSS animation
const style = document.createElement('style');
style.textContent = `
  @keyframes sparkleFloat {
    0% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
    100% {
      opacity: 0;
      transform: translateY(-30px) scale(0);
    }
  }
`;
document.head.appendChild(style);

// Add sparkles on interactive elements
document.querySelectorAll('.category-card, .social-btn, .cta-btn').forEach(el => {
  el.addEventListener('mouseenter', (e) => {
    createSparkle(e);
  });
});

// Parallax effect on mouse move
document.addEventListener('mousemove', (e) => {
  const mouseX = e.clientX / window.innerWidth - 0.5;
  const mouseY = e.clientY / window.innerHeight - 0.5;
  
  document.querySelectorAll('.logo-svg').forEach(logo => {
    logo.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px) rotate(${mouseX * 10}deg)`;
  });
  
  document.querySelectorAll('.category-icon').forEach(icon => {
    icon.style.transform = `translate(${mouseX * 5}px, ${mouseY * 5}px)`;
  });
});

// Dynamic video loading function (to be implemented when videos are available)
async function loadVideos() {
  try {
    // Placeholder for future implementation
    // This would fetch videos from your server or a JSON file
    // const response = await fetch('/api/videos');
    // const videos = await response.json();
    // renderVideos(videos);
    
    console.log('Video loading functionality ready for implementation');
  } catch (error) {
    console.error('Error loading videos:', error);
  }
}

function renderVideos(videos) {
  const videoGrid = document.getElementById('videoGrid');
  videoGrid.innerHTML = '';
  
  videos.forEach(video => {
    const videoCard = createVideoCard(video);
    videoGrid.appendChild(videoCard);
  });
}

function createVideoCard(video) {
  const card = document.createElement('div');
  card.className = 'video-card';
  
  card.innerHTML = `
    <div class="video-thumbnail">
      <div class="play-icon">▶</div>
      <div class="video-category">${video.category}</div>
    </div>
    <div class="video-info">
      <h3>${video.question}</h3>
      <div class="video-meta">
        <span class="video-id">Q${String(video.id).padStart(3, '0')}</span>
        <span class="video-duration">22s</span>
      </div>
    </div>
  `;
  
  // Add click handler to play video (to be implemented)
  card.addEventListener('click', () => {
    playVideo(video);
  });
  
  return card;
}

function playVideo(video) {
  // Placeholder for video playback functionality
  // This could open a modal with the video player
  // or redirect to the social media platform
  console.log('Playing video:', video);
  
  // Example: Open Instagram/YouTube link
  // window.open(video.socialMediaLink, '_blank');
}

// Add parallax effect to hero background
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const scrolled = window.pageYOffset;
      const hero = document.querySelector('.hero');
      
      if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.4}px)`;
        hero.style.opacity = `${1 - scrolled / 800}`;
      }
      
      // Parallax for sections
      document.querySelectorAll('.category-card').forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
        if (scrollPercent > 0 && scrollPercent < 1) {
          card.style.transform = `translateY(${(1 - scrollPercent) * 30}px)`;
        }
      });
      
      ticking = false;
    });
    ticking = true;
  }
});

// Stats counter animation
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current);
  }, 16);
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
      entry.target.classList.add('animated');
      const statNumbers = entry.target.querySelectorAll('.stat-number');
      statNumbers.forEach(num => {
        const target = parseInt(num.textContent);
        if (!isNaN(target)) {
          num.textContent = '0';
          animateCounter(num, target);
        }
      });
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Handle external link tracking (optional)
document.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const platform = this.classList.contains('instagram') ? 'Instagram' : 
                     this.classList.contains('youtube') ? 'YouTube' : 
                     this.classList.contains('tiktok') ? 'TikTok' : 'External';
    console.log(`User clicked: ${platform} link`);
    // Add analytics tracking here if needed
  });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  console.log('BrainZap website loaded! ⚡');
  // loadVideos(); // Uncomment when ready to load videos dynamically
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Close any open modals/overlays
    closeAllModals();
  }
});

function closeAllModals() {
  // Placeholder for modal closing functionality
  console.log('Closing modals');
}

// Service Worker registration (optional, for PWA functionality)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment when service worker is implemented
    // navigator.serviceWorker.register('/sw.js')
    //   .then(reg => console.log('Service Worker registered'))
    //   .catch(err => console.log('Service Worker registration failed'));
  });
}
