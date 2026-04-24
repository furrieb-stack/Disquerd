class ThemeManager {
  constructor() {
    this.toggle = document.getElementById('themeToggle');
    this.html = document.documentElement;
    this.init();
  }
  init() {
    const saved = localStorage.getItem('theme') || 'dark';
    this.html.setAttribute('data-theme', saved);
    this.toggle.addEventListener('click', () => {
      const current = this.html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      this.html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }
}

class MobileMenu {
  constructor() {
    this.btn = document.getElementById('mobileMenuBtn');
    this.nav = document.getElementById('navLinks');
    this.init();
  }
  init() {
    this.btn.addEventListener('click', () => {
      this.nav.classList.toggle('active');
      this.btn.classList.toggle('active');
    });
    this.nav.querySelectorAll('.nav-item').forEach(link => {
      link.addEventListener('click', () => {
        this.nav.classList.remove('active');
        this.btn.classList.remove('active');
      });
    });
    document.addEventListener('click', (e) => {
      if (!this.btn.contains(e.target) && !this.nav.contains(e.target)) {
        this.nav.classList.remove('active');
        this.btn.classList.remove('active');
      }
    });
  }
}

class ScrollReveal {
  constructor() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, entry.target.dataset.revealDelay || 0);
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '20px' });
    this.init();
  }
  init() {
    document.querySelectorAll('[data-reveal]').forEach(el => {
      this.observer.observe(el);
    });
  }
}

class CounterAnimation {
  constructor() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animate(entry.target);
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.8 });
    this.init();
  }
  init() {
    document.querySelectorAll('.counter').forEach(el => this.observer.observe(el));
  }
  animate(el) {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const valueEl = el.querySelector('.stat-value');
    const duration = 2000;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(eased * target);
      valueEl.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else valueEl.textContent = target + suffix;
    };
    requestAnimationFrame(step);
  }
}

class TypingEffect {
  constructor() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.start(entry.target);
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    this.init();
  }
  init() {
    const el = document.querySelector('.typing');
    if (el) {
      el.textContent = '';
      this.observer.observe(el);
    }
  }
  start(el) {
    const text = el.dataset.text;
    let i = 0;
    el.classList.remove('done');
    const type = () => {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(type, 60 + Math.random() * 40);
      } else {
        el.classList.add('done');
      }
    };
    type();
  }
}

class CursorGlow {
  constructor() {
    this.glow = document.querySelector('.cursor-glow');
    this.init();
  }
  init() {
    document.addEventListener('mousemove', (e) => {
      this.glow.style.left = e.clientX + 'px';
      this.glow.style.top = e.clientY + 'px';
      this.glow.classList.add('active');
    });
    document.addEventListener('mouseleave', () => {
      this.glow.classList.remove('active');
    });
  }
}

class ParallaxOrbs {
  constructor() {
    this.orbs = document.querySelectorAll('.gradient-orb');
    this.init();
  }
  init() {
    document.addEventListener('mousemove', (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      this.orbs.forEach((orb, index) => {
        const speed = (index + 1) * 30;
        const offsetX = (x - 0.5) * speed;
        const offsetY = (y - 0.5) * speed;
        orb.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
      });
    });
  }
}

class TiltEffect {
  constructor() {
    this.init();
  }
  init() {
    document.querySelectorAll('.tilt-effect').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -5;
        const rotateY = (x - centerX) / centerX * 5;
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
      });
    });
  }
}

class MagneticButtons {
  constructor() {
    this.init();
  }
  init() {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }
}

class RippleEffect {
  constructor() {
    this.init();
  }
  init() {
    document.querySelectorAll('.ripple').forEach(btn => {
      btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
        this.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
      });
    });
  }
}

class CopyPip {
  constructor() {
    this.init();
  }
  init() {
    document.querySelectorAll('.copy-pip').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.dataset.copy;
        navigator.clipboard.writeText(text).then(() => {
          btn.classList.add('copied');
          setTimeout(() => btn.classList.remove('copied'), 2000);
        });
      });
    });
  }
}

class ParticlesBackground {
  constructor() {
    this.container = document.getElementById('particles');
    this.colors = ['#ff4757', '#ff6b7a', '#7c3aed', '#06b6d4', '#f59e0b'];
    this.init();
  }
  init() {
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.bottom = -(Math.random() * 100) + 'px';
      particle.style.width = particle.style.height = (Math.random() * 4 + 2) + 'px';
      particle.style.background = this.colors[Math.floor(Math.random() * this.colors.length)];
      particle.style.animationDuration = (Math.random() * 15 + 15) + 's';
      particle.style.animationDelay = Math.random() * 10 + 's';
      particle.style.opacity = Math.random() * 0.5 + 0.1;
      this.container.appendChild(particle);
    }
  }
}

class NavScrollProgress {
  constructor() {
    this.progress = document.querySelector('.nav-progress');
    this.init();
  }
  init() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      this.progress.style.width = scrollPercent + '%';
    });
  }
}

class SmoothScroll {
  constructor() {
    this.init();
  }
  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new ThemeManager();
  new MobileMenu();
  new ScrollReveal();
  new CounterAnimation();
  new TypingEffect();
  new CursorGlow();
  new ParallaxOrbs();
  new TiltEffect();
  new MagneticButtons();
  new RippleEffect();
  new CopyPip();
  new ParticlesBackground();
  new NavScrollProgress();
  new SmoothScroll();
});

console.log('%c🚀 Disquerd v0.5.0', 'color: #ff4757; font-size: 20px; font-weight: bold;');
console.log('%cModern Python Discord Bot Framework', 'color: #8be9fd; font-size: 14px;');
console.log('%cdisquerd.dev', 'color: #50fa7b; font-size: 12px;');