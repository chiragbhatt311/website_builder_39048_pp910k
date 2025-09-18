document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for contacting Launch Furniture! We will get back to you soon.');
    form.reset();
  });
});