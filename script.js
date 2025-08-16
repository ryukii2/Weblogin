function toggleMenu() {
    const overlay = document.getElementById("overlayMenu");
    const hamburger = document.querySelector(".hamburger");
    
    console.log('Toggle menu clicked'); // Debug log
    
    if (overlay.style.width === "100%" || overlay.style.width === "300px") {
        // Tutup menu
        overlay.style.width = "0";
        hamburger.classList.remove("active");
        document.body.style.overflow = "auto"; // Enable scroll
    } else {
        // Buka menu
        overlay.style.width = "300px"; // Fixed width instead of 100%
        hamburger.classList.add("active");
        document.body.style.overflow = "hidden"; // Disable scroll
    }
}

// Pastikan DOM sudah loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded'); // Debug log
    
    const overlayLinks = document.querySelectorAll('.overlay-content a:not(.closebtn)');
    const overlayButton = document.querySelector('.overlay-content .btn-login');
    const hamburger = document.querySelector(".hamburger");
    const overlay = document.getElementById("overlayMenu");
    
    // Debug check
    console.log('Hamburger found:', hamburger);
    console.log('Overlay found:', overlay);
    
    // Tutup menu ketika link diklik
    overlayLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default untuk testing
            toggleMenu();
        });
    });
    
    // Tutup menu ketika button diklik
    if (overlayButton) {
        overlayButton.addEventListener('click', function(e) {
            e.preventDefault();
            toggleMenu();
        });
    }
    
    // Tambahkan event listener langsung ke hamburger juga
    if (hamburger) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMenu();
        });
    }
    
    // Tutup menu ketika user mengklik di luar area menu
    document.addEventListener('click', function(e) {
        if (overlay && overlay.style.width !== "0" && overlay.style.width !== "") {
            if (!overlay.contains(e.target) && !hamburger.contains(e.target)) {
                toggleMenu();
            }
        }
    });
});

// Handle resize window
window.addEventListener('resize', function() {
    const overlay = document.getElementById("overlayMenu");
    const hamburger = document.querySelector(".hamburger");
    
    if (window.innerWidth > 768) {
        if (overlay) overlay.style.width = "0";
        if (hamburger) hamburger.classList.remove("active");
        document.body.style.overflow = "auto";
    }
});