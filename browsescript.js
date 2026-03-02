// Fixed JavaScript for sidebar functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded - sidebar ready');
    
    const menuToggle = document.getElementById('menuToggle');
    const sidenav = document.getElementById('sidenav');
    const mainContent = document.getElementById('mainContent');
    
    // Simple toggle function - FIXED VERSION
    function toggleSidebar() {
        console.log('Toggle clicked! Current state:', sidenav.classList.contains('expanded'));
        
        const isExpanding = !sidenav.classList.contains('expanded');
        
        sidenav.classList.toggle('expanded');
        mainContent.classList.toggle('expanded');
        
        // If collapsing the sidebar, close ALL submenus
        if (!isExpanding) {
            closeAllSubmenus();
        }
    }
    
    // Function to close all submenus
    function closeAllSubmenus() {
        const submenuToggles = document.querySelectorAll('.submenu-toggle');
        const submenus = document.querySelectorAll('.sidenavsubmenu');
        
        submenuToggles.forEach(toggle => {
            toggle.classList.remove('active');
        });
        
        submenus.forEach(submenu => {
            submenu.classList.remove('active');
        });
        
        console.log('All submenus closed');
    }
    
    // Add click event to toggle button
    if (menuToggle && sidenav && mainContent) {
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleSidebar();
        });
        console.log('Toggle event listener added');
    }
    
    // Submenu functionality - FIXED
    const submenuToggles = document.querySelectorAll('.submenu-toggle');
    
    submenuToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // If sidebar is collapsed, expand it first
            if (!sidenav.classList.contains('expanded')) {
                sidenav.classList.add('expanded');
                mainContent.classList.add('expanded');
                // Wait for expansion then open the submenu
                setTimeout(() => {
                    openSingleSubmenu(this);
                }, 300);
                return;
            }
            
            // If sidebar is already expanded, toggle the submenu
            openSingleSubmenu(this);
        });
    });
    
    // Function to open only one submenu at a time
    function openSingleSubmenu(clickedToggle) {
        // Close all other submenus first
        submenuToggles.forEach(otherToggle => {
            if (otherToggle !== clickedToggle) {
                otherToggle.classList.remove('active');
                const otherSubmenu = otherToggle.nextElementSibling;
                if (otherSubmenu && otherSubmenu.classList.contains('sidenavsubmenu')) {
                    otherSubmenu.classList.remove('active');
                }
            }
        });
        
        // Toggle current submenu
        const isActive = clickedToggle.classList.contains('active');
        clickedToggle.classList.toggle('active');
        const submenu = clickedToggle.nextElementSibling;
        
        if (submenu && submenu.classList.contains('sidenavsubmenu')) {
            submenu.classList.toggle('active');
        }
    }
    
    // Close submenus when clicking outside (only when sidebar is expanded)
    document.addEventListener('click', function(e) {
        if (sidenav.classList.contains('expanded') && 
            !e.target.closest('.sidenav') && 
            !e.target.closest('.menu-toggle')) {
            closeAllSubmenus();
        }
    });
    
    // Ensure submenus are closed when sidebar is collapsed
    function checkSidebarState() {
        if (!sidenav.classList.contains('expanded')) {
            closeAllSubmenus();
        }
    }
    
    // Initialize - ensure proper state on load
    checkSidebarState();
    
    // Also check on resize
    window.addEventListener('resize', checkSidebarState);
});