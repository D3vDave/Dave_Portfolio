const themeToggle = document.getElementById('theme-toggle');
const page = document.body;
const year = document.getElementById('year');
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(isDark) {
  page.classList.toggle('theme-dark', isDark);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);

  if (themeColor) {
    themeColor.setAttribute('content', isDark ? '#15191F' : '#F4F5F7');
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('dave-portfolio-theme');
} catch {
  // The theme still works for this visit when browser storage is unavailable.
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

themeToggle.addEventListener('click', () => {
  const isDark = !page.classList.contains('theme-dark');
  applyTheme(isDark);

  try {
    localStorage.setItem('dave-portfolio-theme', isDark ? 'dark' : 'light');
  } catch {
    // Ignore storage errors; the selected theme remains active until the page closes.
  }
});

year.textContent = new Date().getFullYear();
