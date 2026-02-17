// Theme Management
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const body = document.body;

// Load saved theme or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

// Toggle theme
themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // Add water wave transition
    body.classList.add('theme-transitioning');
    
    // Add sunrise/sunset animation
    if (newTheme === 'light') {
        themeToggle.classList.add('sunrise');
    } else {
        themeToggle.classList.add('sunset');
    }
    
    // Change theme after animation starts
    setTimeout(() => {
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    }, 400);
    
    // Remove transition class
    setTimeout(() => {
        body.classList.remove('theme-transitioning');
        themeToggle.classList.remove('sunrise', 'sunset');
    }, 1200);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('span');
    icon.textContent = theme === 'light' ? '🌙' : '☀️';
}
