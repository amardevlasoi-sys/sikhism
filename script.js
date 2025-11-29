// ===================================
// Sikhism Website - JavaScript
// ===================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
  
  // ============ Navigation ============
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  
  // Navbar scroll effect
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  
  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      
      // Change icon
      if (navLinks.classList.contains('active')) {
        navToggle.textContent = '✕';
      } else {
        navToggle.textContent = '☰';
      }
    });
    
    // Close menu when clicking on a link
    const navLinkItems = navLinks.querySelectorAll('a');
    navLinkItems.forEach(link => {
      link.addEventListener('click', function() {
        navLinks.classList.remove('active');
        navToggle.textContent = '☰';
      });
    });
  }
  
  // ============ Smooth Scroll ============
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        const offsetTop = target.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // ============ Scroll Reveal Animation ============
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, observerOptions);
  
  // Observe all scroll-reveal elements
  document.querySelectorAll('.scroll-reveal').forEach(element => {
    observer.observe(element);
  });
  
  // ============ Quote Rotation (Home Page) ============
  const quotes = [
    {
      gurmukhi: "ਸਭਨਾ ਜੀਆ ਕਾ ਇਕੁ ਦਾਤਾ ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ",
      english: "There is One Giver of all souls; may I never forget Him.",
      reference: "Guru Granth Sahib Ji, Ang 8"
    },
    {
      gurmukhi: "ਨਾਨਕ ਨਾਮ ਚੜ੍ਹਦੀ ਕਲਾ, ਤੇਰੇ ਭਾਣੇ ਸਰਬੱਤ ਦਾ ਭਲਾ",
      english: "O Nanak, may the Naam be exalted, and in Thy Will, may all prosper.",
      reference: "Sikh Prayer"
    },
    {
      gurmukhi: "ਸੋ ਕਿਉ ਮੰਦਾ ਆਖੀਐ ਜਿਤੁ ਜੰਮਹਿ ਰਾਜਾਨ",
      english: "So why call her bad? From her, kings are born.",
      reference: "Guru Granth Sahib Ji, Ang 473"
    },
    {
      gurmukhi: "ਜਿਨ੍ਹ੍ਹ ਪ੍ਰੇਮ ਕੀਓ ਤਿਨ੍ਹ੍ਹ ਹੀ ਪ੍ਰਭ ਪਾਇਓ",
      english: "Those who have loved are those who have found God.",
      reference: "Guru Granth Sahib Ji, Ang 1"
    }
  ];
  
  const heroQuote = document.querySelector('.hero-quote');
  if (heroQuote && window.location.pathname.includes('index.html') || window.location.pathname === '/') {
    let currentQuoteIndex = 0;
    
    function rotateQuote() {
      currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
      const quote = quotes[currentQuoteIndex];
      
      heroQuote.style.opacity = '0';
      
      setTimeout(() => {
        heroQuote.innerHTML = `
          <p>${quote.gurmukhi}</p>
          <p>${quote.english}</p>
          <cite>— ${quote.reference}</cite>
        `;
        heroQuote.style.opacity = '1';
      }, 500);
    }
    
    // Rotate quote every 8 seconds
    setInterval(rotateQuote, 8000);
  }
  
  // ============ Timeline Interaction ============
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  timelineItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });
  
  // ============ Card Hover Effects ============
  const cards = document.querySelectorAll('.card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });
  
  // ============ Lazy Loading Images ============
  const images = document.querySelectorAll('img');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease-in';
        
        setTimeout(() => {
          img.style.opacity = '1';
        }, 100);
        
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => {
    imageObserver.observe(img);
  });
  
  // ============ Back to Top Button (Optional) ============
  let backToTopButton = document.createElement('button');
  backToTopButton.innerHTML = '↑';
  backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #F4E4C1 0%, #D4AF37 100%);
    color: #1B3A52;
    border: none;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 20px rgba(212, 175, 55, 0.3);
  `;
  
  document.body.appendChild(backToTopButton);
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      backToTopButton.style.opacity = '1';
      backToTopButton.style.pointerEvents = 'auto';
    } else {
      backToTopButton.style.opacity = '0';
      backToTopButton.style.pointerEvents = 'none';
    }
  });
  
  backToTopButton.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  backToTopButton.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
    this.style.boxShadow = '0 6px 25px rgba(212, 175, 55, 0.4)';
  });
  
  backToTopButton.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 4px 20px rgba(212, 175, 55, 0.3)';
  });
  
  // ============ Console Message ============
  console.log('%cਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖਾਲਸਾ, ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫਤਿਹ', 'color: #D4AF37; font-size: 20px; font-weight: bold;');
  console.log('%cWelcome to the Sikhism Spiritual Journey website', 'color: #1B3A52; font-size: 14px;');
  
});
