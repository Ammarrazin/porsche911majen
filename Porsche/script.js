document.addEventListener('DOMContentLoaded', () => {
    
    // --- Responsive Mobile Navigation Toggle ---
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const sidebarNav = document.getElementById('sidebar-nav');

    if (menuToggle && sidebarNav) {
        menuToggle.addEventListener('click', () => {
            sidebarNav.classList.toggle('open');
            menuToggle.textContent = sidebarNav.classList.contains('open') ? 'Close' : 'Menu';
        });
    }

    // --- Font Size Adjustment System ---
    const btnIncText = document.getElementById('btn-inc-text');
    const btnDecText = document.getElementById('btn-dec-text');
    let currentSize = 16; 

    if (btnIncText && btnDecText) {
        btnIncText.addEventListener('click', () => {
            if (currentSize < 22) { 
                currentSize += 2;
                document.documentElement.style.setProperty('--base-font-size', `${currentSize}px`);
            }
        });

        btnDecText.addEventListener('click', () => {
            if (currentSize > 12) { 
                currentSize -= 2;
                document.documentElement.style.setProperty('--base-font-size', `${currentSize}px`);
            }
        });
    }

    // --- Dynamic Dark / Race Mode Toggle ---
    const headerControls = document.querySelector('.accessibility-controls');
    if (headerControls) {
        // Build the theme button injection element safely
        const themeBtn = document.createElement('button');
        themeBtn.id = 'theme-toggle';
        themeBtn.textContent = 'Race Mode';
        themeBtn.title = 'Toggle Dark Theme';
        
        // Add it to the front of controls
        headerControls.insertBefore(themeBtn, headerControls.firstChild);

        // Check local storage setup for state persistence
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-theme');
            themeBtn.textContent = 'Day Mode';
        }

        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            
            themeBtn.textContent = isDark ? 'Day Mode' : 'Race Mode';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
});