console.log("Isiqhawe Property Platform Initialized");

// GLOBAL SUCCESS MESSAGE
window.showToast = function(message, type = 'success') {
  const toast = document.createElement('div');
  toast.innerText = message;
  
  let bgClass = 'bg-green-600';
  if (type === 'error') bgClass = 'bg-red-600';
  if (type === 'info') bgClass = 'bg-blue-600';

  toast.className = `
    fixed
    bottom-6
    right-6
    ${bgClass}
    text-white
    px-6
    py-3
    rounded-xl
    shadow-xl
    z-50
    transition-all
    duration-300
    transform
    translate-y-0
    opacity-100
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Backwards compatibility
window.showMessage = window.showToast;

document.addEventListener('DOMContentLoaded', () => {
  // Coming soon links handler
  const comingSoonLinks = document.querySelectorAll('.coming-soon');
  comingSoonLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.showToast('Coming Soon', 'info');
    });
  });
});