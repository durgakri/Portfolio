// ============================================
// MODERN PORTFOLIO JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  
  // ============================================
  // THEME TOGGLE
  // ============================================
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  
  // Check for saved theme preference (default is light)
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
  }
  
  // Toggle theme
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      body.classList.toggle('dark-theme');
      const isDark = body.classList.contains('dark-theme');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      
      // Add smooth animation
      themeToggle.style.transform = 'rotate(360deg)';
      setTimeout(() => {
        themeToggle.style.transform = 'rotate(0deg)';
      }, 300);
    });
  }
  
  // ============================================
  // TYPED EFFECT
  // ============================================
  const words = [
    'Software Engineer',
    'Full Stack Developer',
    'Salesforce Developer',
    'Problem Solver'
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typedElement = document.getElementById('typed');
  const TYPING_SPEED = 100;
  const DELETING_SPEED = 50;
  const PAUSE_DURATION = 2000;
  
  function typeEffect() {
    if (!typedElement) return;
    
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typedElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, PAUSE_DURATION);
      return;
    }
    
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
    
    const speed = isDeleting ? DELETING_SPEED : TYPING_SPEED;
    setTimeout(typeEffect, speed);
  }
  
  typeEffect();
  
  // ============================================
  // MOBILE NAVIGATION TOGGLE
  // ============================================
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.contains('open');
      mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', !isOpen);
      
      // Animate hamburger icon
      const spans = navToggle.querySelectorAll('span');
      if (mainNav.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translateY(8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
    
    // Close mobile nav when clicking on a link
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }
  
  // ============================================
  // SMOOTH SCROLLING
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const headerHeight = document.querySelector('.site-header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight - 20;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
  
  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================
  const revealElements = document.querySelectorAll('[data-reveal]');
  
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;
    
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      
      if (elementTop < windowHeight - revealPoint) {
        element.classList.add('revealed');
      }
    });
  };
  
  // Initial check
  revealOnScroll();
  
  // Throttled scroll event
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        revealOnScroll();
        ticking = false;
      });
      ticking = true;
    }
  });
  
  // ============================================
  // COPY EMAIL TO CLIPBOARD
  // ============================================
  const copyEmailBtn = document.getElementById('copyEmail');
  const email = 'durgaji2004@gmail.com';
  
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = '✓ Email Copied!';
        copyEmailBtn.style.background = 'var(--accent-primary)';
        copyEmailBtn.style.color = 'var(--bg-primary)';
        
        setTimeout(() => {
          copyEmailBtn.textContent = originalText;
          copyEmailBtn.style.background = '';
          copyEmailBtn.style.color = '';
        }, 2000);
      } catch (err) {
        console.error('Failed to copy email:', err);
        copyEmailBtn.textContent = 'Failed to copy';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy Email';
        }, 2000);
      }
    });
  }
  
  // ============================================
  // HEADER SCROLL EFFECT
  // ============================================
  const header = document.querySelector('.site-header');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.style.padding = '0.5rem 0';
      header.style.boxShadow = '0 2px 20px var(--shadow-color)';
    } else {
      header.style.padding = '1rem 0';
      header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });
  
  // ============================================
  // FOOTER YEAR
  // ============================================
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
  
  // ============================================
  // PARALLAX EFFECT FOR HERO
  // ============================================
  const hero = document.querySelector('.hero');
  
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallaxSpeed = 0.5;
      if (scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
      }
    });
  }
  
  // ============================================
  // SKILL DOTS ANIMATION ON HOVER
  // ============================================
  const skillCards = document.querySelectorAll('.skill-card');
  
  skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const dots = card.querySelectorAll('.skill-dots .dot.filled');
      dots.forEach((dot, index) => {
        setTimeout(() => {
          dot.style.transform = 'scale(1.3)';
          setTimeout(() => {
            dot.style.transform = 'scale(1)';
          }, 200);
        }, index * 50);
      });
    });
  });
  
  // ============================================
  // PROJECT CARD TILT EFFECT
  // ============================================
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
  
  // ============================================
  // TIMELINE ANIMATION
  // ============================================
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  const animateTimeline = () => {
    timelineItems.forEach((item, index) => {
      const itemTop = item.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (itemTop < windowHeight - 100) {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
      }
    });
  };
  
  // Initial setup
  timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-50px)';
    item.style.transition = 'all 0.6s ease-out';
  });
  
  animateTimeline();
  window.addEventListener('scroll', animateTimeline);
  

  // ============================================
  // CONSOLE MESSAGE
  // ============================================
  console.log('%c👋 Hello, Developer!', 'font-size: 20px; font-weight: bold; color: #fff; background: #000; padding: 10px;');
  console.log('%cThanks for checking out the console! 🚀', 'font-size: 14px; color: #666;');
  console.log('%cInterested in collaborating? Email: durgaji2004@gmail.com', 'font-size: 14px; color: #666;');
  
});
