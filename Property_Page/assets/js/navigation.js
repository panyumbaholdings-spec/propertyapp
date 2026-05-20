// Navigation and dynamic mobile menu handling
(function() {
  function initNavigation() {
    // Find all nav elements on the page
    const navs = document.querySelectorAll('nav');
    navs.forEach(nav => {
      // Find hamburger button (button visible on mobile)
      const hamburger = nav.querySelector('button.md\\:hidden, button[class*="md:hidden"], button:has(.material-symbols-outlined)');
      if (!hamburger) return;

      // Add click handler to toggle mobile menu
      hamburger.addEventListener('click', (e) => {
        e.preventDefault();
        
        let mobileMenu = nav.querySelector('#mobileMenu');
        if (!mobileMenu) {
          // Dynamically build mobile menu container
          mobileMenu = document.createElement('div');
          mobileMenu.id = 'mobileMenu';
          // Ensure it's hidden by default, styled for mobile overlay
          mobileMenu.className = 'hidden md:hidden bg-primary border-t border-white/10 w-full px-6 py-4 flex flex-col gap-3 text-left';
          
          // Find all links in the nav to copy
          const links = nav.querySelectorAll('a');
          links.forEach(link => {
            // Skip logo / branding links
            if (
              link.classList.contains('text-2xl') || 
              link.innerText.trim() === 'Isiqhawe Investments' ||
              link.innerText.trim() === 'Isiqhawe'
            ) {
              return;
            }
            
            const clonedLink = link.cloneNode(true);
            // Apply mobile-appropriate styling
            clonedLink.className = 'block text-white/70 hover:text-secondary py-2 font-medium transition duration-200';
            
            // Check if active and apply active styles
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            const href = clonedLink.getAttribute('href');
            if (href === currentPage || (currentPage === 'index.html' && href === '')) {
              clonedLink.className = 'block text-secondary py-2 font-medium transition duration-200 border-l-2 border-secondary pl-2';
            }
            
            mobileMenu.appendChild(clonedLink);
          });
          
          // If there is an "Invest Now" / "List Your Property" button in nav, append it to mobile menu
          const navButton = nav.querySelector('a[class*="bg-secondary"], button[class*="primary-btn"], a[id="getStartedBtn"]');
          if (navButton) {
            const clonedBtn = navButton.cloneNode(true);
            clonedBtn.className = 'block text-center bg-secondary text-primary px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition mt-2 w-full';
            // Make sure button is visible on mobile inside the menu
            clonedBtn.classList.remove('hidden');
            mobileMenu.appendChild(clonedBtn);
          }
          
          nav.appendChild(mobileMenu);
        }
        
        // Toggle visibility
        mobileMenu.classList.toggle('hidden');
      });
    });

    // Highlight active link in both desktop and mobile menus
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const allLinks = document.querySelectorAll('nav a');
    allLinks.forEach(link => {
      const href = link.getAttribute('href');
      // Highlight exact matches or home matches
      if (href === currentPage || (currentPage === 'index.html' && href === '')) {
        link.classList.add('nav-active');
        if (link.classList.contains('text-white/75')) {
          link.classList.remove('text-white/75');
          link.classList.add('text-secondary');
        }
      } else {
        link.classList.remove('nav-active');
      }
    });
  }

  // Expose function globally
  window.initNavigation = initNavigation;
  window.toggleMobileMenu = function() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
      mobileMenu.classList.toggle('hidden');
    }
  };

  // Run on DOM load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
})();