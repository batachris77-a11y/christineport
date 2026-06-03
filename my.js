document.addEventListener('DOMContentLoaded', () => {
  const title = document.querySelector('title');
  if (title) {
    title.textContent = 'Portfolio loaded';
  }

  console.log('Portfolio script is running.');
});