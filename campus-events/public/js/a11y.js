//  Skip link focus handling only 

document.addEventListener('DOMContentLoaded', () => {
  const skipLink = document.querySelector('.skip-link');
  const main = document.getElementById('main');

  if (skipLink && main) {
    skipLink.addEventListener('click', (e) => {
      e.preventDefault();
      main.focus();
    });
  }
});