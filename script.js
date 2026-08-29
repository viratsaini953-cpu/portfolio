/* ==========================================================================
   VANSH SAINI - PORTFOLIO & STORYLINE PRESENTATION INTERACTIVE SCRIPT
   ========================================================================== */

// Open CV Modal Function
function openCvModal() {
    const cvModal = document.getElementById("cvModal");
    if (cvModal) {
        cvModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

// Close CV Modal Function
function closeCvModal() {
    const cvModal = document.getElementById("cvModal");
    if (cvModal) {
        cvModal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
    setupEventListeners();
});

// Copy Portfolio URL Function
function copyPortfolioUrl() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        showToast("Portfolio Link copied to clipboard!");
    }).catch(() => {
        showToast("Link: " + window.location.href);
    });
}

// Show Toast Notification
function showToast(msg) {
    const toast = document.getElementById("toastNotification");
    if (toast) {
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${msg}`;
        toast.classList.add("show");
        setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }
}

// Event Listeners
function setupEventListeners() {
    // Copy URL Button
    const btnCopy = document.getElementById("btn-copy-url");
    if (btnCopy) btnCopy.addEventListener("click", copyPortfolioUrl);
    
    // Mobile Drawer Toggle
    const mobileBtn = document.getElementById("mobileToggle");
    const navMenu = document.getElementById("navMenu");
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
    }
    
    // Keyboard Escape to close modal
    document.addEventListener("keydown", (e) => {
        const cvModal = document.getElementById("cvModal");
        if (cvModal && cvModal.classList.contains("active")) {
            if (e.key === "Escape") closeCvModal();
        }
    });
}
