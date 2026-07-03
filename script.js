const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const orderButtons = document.querySelectorAll('.order-btn');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();

  formMessage.classList.remove('success', 'error');

  if (!name) {
    formMessage.textContent = 'Please enter your name.';
    formMessage.classList.add('error');
    return;
  }

  formMessage.textContent = `Thank you, ${name}! We received your message.`;
  formMessage.classList.add('success');
  contactForm.reset();
});

orderButtons.forEach((button) => {
  button.addEventListener('click', () => {
    button.textContent = 'Added to cart!';
    button.disabled = true;
    button.style.opacity = '0.9';
    setTimeout(() => {
      button.textContent = 'Order Now';
      button.disabled = false;
      button.style.opacity = '1';
    }, 1500);
  });
});
