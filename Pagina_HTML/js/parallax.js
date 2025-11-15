// ===== CONSTANTS =====
const PARALLAX_SPEED_SLOW = 0.5;
const PARALLAX_SPEED_MEDIUM = 0.3;
const PARALLAX_SPEED_FAST = 0.15;

// ===== PARALLAX EFFECT CLASS =====
/**
 * Class to handle parallax scrolling effects
 */
class ParallaxEffect {
  constructor() {
    this.layers = {
      back: document.querySelectorAll('.parallax-layer-back'),
      mid: document.querySelectorAll('.parallax-layer-mid'),
      base: document.querySelectorAll('.parallax-layer-base')
    };
    this.initializeParallax();
  }

  /**
   * Initialize parallax scroll event
   */
  initializeParallax() {
    window.addEventListener('scroll', this.handleScroll.bind(this));
    // Trigger initial calculation
    this.handleScroll();
  }

  /**
   * Handle scroll event and update layer positions
   */
  handleScroll() {
    const scrollPosition = window.pageYOffset;

    // Move back layers (slowest)
    this.layers.back.forEach(layer => {
      const speed = PARALLAX_SPEED_SLOW;
      const yPos = -(scrollPosition * speed);
      layer.style.transform = `translateY(${yPos}px)`;
    });

    // Move mid layers (medium speed)
    this.layers.mid.forEach(layer => {
      const speed = PARALLAX_SPEED_MEDIUM;
      const yPos = -(scrollPosition * speed);
      layer.style.transform = `translateY(${yPos}px)`;
    });

    // Move base layers (fastest)
    this.layers.base.forEach(layer => {
      const speed = PARALLAX_SPEED_FAST;
      const yPos = -(scrollPosition * speed);
      layer.style.transform = `translateY(${yPos}px)`;
    });
  }
}

// ===== PLANET ROTATION CLASS =====
/**
 * Class to handle planet rotation on scroll
 */
class PlanetRotation {
  constructor() {
    this.planets = document.querySelectorAll('.parallax-planet');
    this.initializeRotation();
  }

  /**
   * Initialize rotation effect
   */
  initializeRotation() {
    window.addEventListener('scroll', this.rotatePlanets.bind(this));
  }

  /**
   * Rotate planets based on scroll position
   */
  rotatePlanets() {
    const scrollPosition = window.pageYOffset;

    this.planets.forEach((planet, index) => {
      const rotationSpeed = 0.1 + (index * 0.05);
      const rotation = scrollPosition * rotationSpeed;
      planet.style.transform = `rotate(${rotation}deg)`;
    });
  }
}

// ===== STARS ANIMATION CLASS =====
/**
 * Class to create animated stars
 */
class StarsAnimation {
  constructor() {
    this.createStars();
  }

  /**
   * Create random stars in the background
   */
  createStars() {
    const starsContainers = document.querySelectorAll('.stars');
    
    starsContainers.forEach(container => {
      const starsCount = 100;
      
      for (let i = 0; i < starsCount; i++) {
        const star = document.createElement('div');
        star.className = 'star-point';
        star.style.cssText = `
          position: absolute;
          width: ${Math.random() * 3}px;
          height: ${Math.random() * 3}px;
          background: white;
          border-radius: 50%;
          top: ${Math.random() * 100}%;
          left: ${Math.random() * 100}%;
          opacity: ${Math.random()};
          animation: twinkle ${2 + Math.random() * 3}s infinite;
        `;
        container.appendChild(star);
      }
    });
  }
}

// ===== SCROLL PROGRESS INDICATOR =====
/**
 * Class to show scroll progress
 */
class ScrollProgress {
  constructor() {
    this.createProgressBar();
    this.updateProgress();
  }

  /**
   * Create progress bar element
   */
  createProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 0%;
      height: 3px;
      background: linear-gradient(90deg, rgb(148, 222, 246), rgb(100, 200, 255));
      z-index: 9999;
      transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', this.updateProgress.bind(this));
  }

  /**
   * Update progress bar based on scroll position
   */
  updateProgress() {
    const progressBar = document.getElementById('scroll-progress');
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = `${scrolled}%`;
  }
}

// ===== SECTION FADE IN CLASS =====
/**
 * Class to handle section fade-in animations
 */
class SectionFadeIn {
  constructor() {
    this.sections = document.querySelectorAll('.parallax-section');
    this.initializeObserver();
  }

  /**
   * Initialize Intersection Observer for sections
   */
  initializeObserver() {
    const options = {
      threshold: 0.3,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
        }
      });
    }, options);

    this.sections.forEach(section => {
      section.style.opacity = '0';
      section.style.transition = 'opacity 1s ease';
      observer.observe(section);
    });

    // Add CSS for visible state
    const style = document.createElement('style');
    style.textContent = '.section-visible { opacity: 1 !important; }';
    document.head.appendChild(style);
  }
}

// ===== MOUSE PARALLAX CLASS =====
/**
 * Class to handle mouse movement parallax
 */
class MouseParallax {
  constructor() {
    this.initializeMouseParallax();
  }

  /**
   * Initialize mouse parallax effect
   */
  initializeMouseParallax() {
    document.addEventListener('mousemove', this.handleMouseMove.bind(this));
  }

  /**
   * Handle mouse movement
   * @param {MouseEvent} event - Mouse event
   */
  handleMouseMove(event) {
    const mouseX = event.clientX / window.innerWidth - 0.5;
    const mouseY = event.clientY / window.innerHeight - 0.5;

    const planets = document.querySelectorAll('.parallax-planet');
    planets.forEach((planet, index) => {
      const speed = 20 + (index * 10);
      const x = mouseX * speed;
      const y = mouseY * speed;
      
      planet.style.transform = `translate(${x}px, ${y}px) rotate(${x}deg)`;
    });
  }
}

// ===== INITIALIZATION =====
/**
 * Initialize all parallax effects
 */
function initializeParallaxEffects() {
  new ParallaxEffect();
  new PlanetRotation();
  new StarsAnimation();
  new ScrollProgress();
  new SectionFadeIn();
  new MouseParallax();
  
  console.log('Parallax effects initialized');
}

// Start when DOM is ready
document.addEventListener('DOMContentLoaded', initializeParallaxEffects);