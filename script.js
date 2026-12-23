const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Replace this placeholder with the business's real enquiry email before publishing.
const BUSINESS_EMAIL = 'YOUR_EMAIL_HERE';
document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  if (BUSINESS_EMAIL === 'YOUR_EMAIL_HERE') {
    document.getElementById('formStatus').textContent = 'The form is ready. Website setup note: add your real business email in script.js (BUSINESS_EMAIL) to enable email submissions.';
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent('Website enquiry — Sikriwal Developers and Decor');
  const body = encodeURIComponent(`Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email') || 'Not provided'}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message')}`);
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  document.getElementById('formStatus').textContent = 'Your email app should open with the enquiry prepared. Please send the email to complete your enquiry.';
});
