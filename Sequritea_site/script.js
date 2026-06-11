const btn = document.getElementById('themeToggle');

if (btn) {
  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
}