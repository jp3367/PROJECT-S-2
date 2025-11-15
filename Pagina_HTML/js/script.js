// ===== CONSTANTS =====
const PLANET_CARD_CLASS = 'planet';
const ACTIVE_CLASS = 'active';
const MISSIONS_STORAGE_KEY = 'space_missions';
const MISSION_FORM_ID = 'mission-form';
const MISSIONS_LIST_ID = 'missions-list';

// ===== PLANET CARD CLASS =====
/**
 * Class to handle planet card interactions
 */
class PlanetCard {
  constructor(element) {
    this.element = element;
    this.element.addEventListener('click', this.toggleActive.bind(this));
  }

  /**
   * Toggle active class on element
   */
  toggleActive() {
    this.element.classList.toggle(ACTIVE_CLASS);
  }
}

// ===== MISSION CLASS =====
/**
 * Class representing a space mission
 */
class Mission {
  constructor(name, destination, year, status) {
    this.id = Date.now() + Math.random();
    this.name = name;
    this.destination = destination;
    this.year = parseInt(year);
    this.status = status;
    this.createdAt = new Date().toISOString();
  }
}

// ===== MISSION MANAGER CLASS =====
/**
 * Class to manage CRUD operations for missions
 */
class MissionManager {
  constructor() {
    this.missions = this.loadMissions();
    this.form = document.getElementById(MISSION_FORM_ID);
    this.listContainer = document.getElementById(MISSIONS_LIST_ID);
    this.initializeForm();
    this.renderMissions();
  }

  /**
   * Load missions from localStorage
   * @returns {Array} Array of missions
   */
  loadMissions() {
    const stored = localStorage.getItem(MISSIONS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : this.getDefaultMissions();
  }

  /**
   * Get default missions
   * @returns {Array} Array of default missions
   */
  getDefaultMissions() {
    return [
      new Mission('Voyager 1', 'Espacio Interestelar', 1977, 'active'),
      new Mission('Apollo 11', 'Luna', 1969, 'completed'),
      new Mission('Mars 2020', 'Marte', 2020, 'active')
    ];
  }

  /**
   * Save missions to localStorage
   */
  saveMissions() {
    localStorage.setItem(MISSIONS_STORAGE_KEY, JSON.stringify(this.missions));
  }

  /**
   * Initialize form event listeners
   */
  initializeForm() {
    if (this.form) {
      this.form.addEventListener('submit', this.handleSubmit.bind(this));
    }
  }

  /**
   * Validate form field
   * @param {string} value - Field value
   * @param {string} errorElementId - Error element ID
   * @param {string} errorMessage - Error message
   * @returns {boolean} Is valid
   */
  validateField(value, errorElementId, errorMessage) {
    const errorElement = document.getElementById(errorElementId);
    if (!value || value.trim() === '') {
      errorElement.textContent = errorMessage;
      return false;
    }
    errorElement.textContent = '';
    return true;
  }

  /**
   * Validate year field
   * @param {number} year - Year value
   * @returns {boolean} Is valid
   */
  validateYear(year) {
    const errorElement = document.getElementById('year-error');
    const currentYear = new Date().getFullYear();
    
    if (!year || isNaN(year)) {
      errorElement.textContent = 'El año es requerido';
      return false;
    }
    
    if (year < 1957 || year > 2100) {
      errorElement.textContent = 'El año debe estar entre 1957 y 2100';
      return false;
    }
    
    errorElement.textContent = '';
    return true;
  }

  /**
   * Validate entire form
   * @param {Object} formData - Form data
   * @returns {boolean} Is valid
   */
  validateForm(formData) {
    const nameValid = this.validateField(
      formData.name, 
      'name-error', 
      'El nombre es requerido'
    );
    
    const destinationValid = this.validateField(
      formData.destination, 
      'destination-error', 
      'El destino es requerido'
    );
    
    const yearValid = this.validateYear(formData.year);
    
    const statusValid = this.validateField(
      formData.status, 
      'status-error', 
      'El estado es requerido'
    );
    
    return nameValid && destinationValid && yearValid && statusValid;
  }

  /**
   * Handle form submission
   * @param {Event} event - Submit event
   */
  handleSubmit(event) {
    event.preventDefault();
    
    const formData = {
      name: document.getElementById('mission-name').value,
      destination: document.getElementById('mission-destination').value,
      year: document.getElementById('mission-year').value,
      status: document.getElementById('mission-status').value
    };
    
    if (this.validateForm(formData)) {
      this.createMission(
        formData.name,
        formData.destination,
        formData.year,
        formData.status
      );
      this.form.reset();
    }
  }

  /**
   * Create new mission (CREATE)
   * @param {string} name - Mission name
   * @param {string} destination - Mission destination
   * @param {number} year - Launch year
   * @param {string} status - Mission status
   */
  createMission(name, destination, year, status) {
    const mission = new Mission(name, destination, year, status);
    this.missions.push(mission);
    this.saveMissions();
    this.renderMissions();
  }

  /**
   * Delete mission (DELETE)
   * @param {number} id - Mission ID
   */
  deleteMission(id) {
    this.missions = this.missions.filter(mission => mission.id !== id);
    this.saveMissions();
    this.renderMissions();
  }

  /**
   * Get status class for styling
   * @param {string} status - Mission status
   * @returns {string} CSS class
   */
  getStatusClass(status) {
    const statusClasses = {
      'active': 'status-active',
      'completed': 'status-completed',
      'planned': 'status-planned'
    };
    return statusClasses[status] || 'status-planned';
  }

  /**
   * Get status text in Spanish
   * @param {string} status - Mission status
   * @returns {string} Status text
   */
  getStatusText(status) {
    const statusTexts = {
      'active': 'Activa',
      'completed': 'Completada',
      'planned': 'Planificada'
    };
    return statusTexts[status] || status;
  }

  /**
   * Render all missions (READ)
   */
  renderMissions() {
    if (!this.listContainer) return;
    
    if (this.missions.length === 0) {
      this.listContainer.innerHTML = '<p style="color: #aaa; text-align: center;">No hay misiones registradas</p>';
      return;
    }
    
    this.listContainer.innerHTML = this.missions
      .map(mission => `
        <div class="mission-card">
          <h4>${this.escapeHtml(mission.name)}</h4>
          <p><strong>Destino:</strong> ${this.escapeHtml(mission.destination)}</p>
          <p><strong>Año:</strong> ${mission.year}</p>
          <span class="mission-status ${this.getStatusClass(mission.status)}">
            ${this.getStatusText(mission.status)}
          </span>
          <br>
          <button class="btn-delete" data-id="${mission.id}">Eliminar Misión</button>
        </div>
      `)
      .join('');
    
    // Add event listeners to delete buttons
    this.listContainer.querySelectorAll('.btn-delete').forEach(button => {
      button.addEventListener('click', (e) => {
        const id = parseFloat(e.target.dataset.id);
        this.deleteMission(id);
      });
    });
  }

  /**
   * Escape HTML to prevent XSS
   * @param {string} text - Text to escape
   * @returns {string} Escaped text
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// ===== SCROLL ANIMATIONS =====
/**
 * Class to handle scroll animations
 */
class ScrollAnimator {
  constructor() {
    this.initializeObserver();
  }

  /**
   * Initialize Intersection Observer
   */
  initializeObserver() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, options);

    // Observe sections
    const sections = document.querySelectorAll('.neptune-section, .missions-section, .about-section');
    sections.forEach(section => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(50px)';
      section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(section);
    });
  }
}

// ===== SMOOTH SCROLL =====
/**
 * Enable smooth scroll for navigation links
 */
function enableSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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
}

// ===== INITIALIZATION =====
/**
 * Initialize all planets on the page
 */
function initializePlanets() {
  const planets = document.querySelectorAll(`.${PLANET_CARD_CLASS}`);
  planets.forEach(planet => new PlanetCard(planet));
}

/**
 * Initialize the application
 */
function initializeApp() {
  initializePlanets();
  
  // Only initialize MissionManager if form exists
  if (document.getElementById(MISSION_FORM_ID)) {
    new MissionManager();
  }
  
  new ScrollAnimator();
  enableSmoothScroll();
  
  console.log('PROJECT S initialized successfully');
}

// Start when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);