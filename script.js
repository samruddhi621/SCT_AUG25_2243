const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('nav-links');

// Toggle mobile menu
function toggleMenu() {
  navLinks.classList.toggle('show');
}

// Change nav background on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
// Login Modal Control
const modal = document.getElementById('loginModal');

function openModal() {
  modal.style.display = 'block';
}

function closeModal() {
  modal.style.display = 'none';
}

// Close when clicking outside the modal content
window.onclick = function(event) {
  if (event.target === modal) {
    closeModal();
  }
}
// Toggle dropdown menus
function toggleDropdown(id) {
  const menu = document.getElementById(id);
  
  // Close any open dropdowns except the one clicked
  document.querySelectorAll('.dropdown-menu').forEach(drop => {
    if (drop.id !== id) {
      drop.classList.remove('show');
    }
  });

  // Toggle clicked menu
  menu.classList.toggle('show');
}
