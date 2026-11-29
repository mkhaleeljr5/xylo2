
    // Intersection Observer for reveal animations
    (function() {
      const reveals = document.querySelectorAll('.reveal');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });
      reveals.forEach(el => observer.observe(el));
    })();

    // Mobile menu toggle (simple)
    const menuBtn = document.querySelector('.menu-button');
    const nav = document.getElementById('navigation');
    menuBtn.addEventListener('click', function() {
      const expanded = this.getAttribute('aria-expanded') === 'true' ? false : true;
      this.setAttribute('aria-expanded', expanded);
      nav.style.display = expanded ? 'flex' : 'none';
      if (expanded) {
        nav.style.flexDirection = 'column';
        nav.style.gap = '1.2rem';
        nav.style.padding = '1.5rem 0';
        nav.style.background = '#fcf9f5';
        nav.style.position = 'absolute';
        nav.style.top = '100%';
        nav.style.left = '0';
        nav.style.right = '0';
        nav.style.paddingLeft = '2rem';
        nav.style.boxShadow = '0 12px 24px rgba(0,0,0,0.04)';
      } else {
        nav.style.display = '';
        nav.style.flexDirection = '';
        nav.style.gap = '';
        nav.style.padding = '';
        nav.style.background = '';
        nav.style.position = '';
        nav.style.top = '';
        nav.style.left = '';
        nav.style.right = '';
        nav.style.boxShadow = '';
      }
    });

    // Close menu on link click (mobile)
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          menuBtn.setAttribute('aria-expanded', 'false');
          nav.style.display = '';
          nav.style.flexDirection = '';
          nav.style.gap = '';
          nav.style.padding = '';
          nav.style.background = '';
          nav.style.position = '';
          nav.style.top = '';
          nav.style.left = '';
          nav.style.right = '';
          nav.style.boxShadow = '';
        }
      });
    });

    // Set year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
