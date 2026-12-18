const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Each service CTA preselects the relevant enquiry category.
document.querySelectorAll('[data-topic]').forEach(link => link.addEventListener('click', () => {
  const topic = link.getAttribute('data-topic');
  const select = document.getElementById('topic');
  if (select && topic) {
    const option = [...select.options].find(item => item.text.toLowerCase() === topic.toLowerCase());
    if (option) select.value = option.value;
  }
}));

const ownerEmail = 'randy.voti@owasp.org';
const form = document.getElementById('contactForm');
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = `Website enquiry: ${data.get('topic')}`;
  const body = [
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Topic: ${data.get('topic')}`,
    '',
    'Message:',
    data.get('message')
  ].join('\n');
  const mailto = `mailto:${ownerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById('formNote').textContent = `Your email application should open with this enquiry addressed to ${ownerEmail}. Please review and press Send in your email app.`;
  window.location.href = mailto;
});

const reviewForm = document.getElementById('reviewForm');
reviewForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!reviewForm.reportValidity()) return;
  const data = new FormData(reviewForm);
  const subject = `Website review submission: ${data.get('rating')}/5 stars`;
  const body = [
    `Name: ${data.get('reviewName')}`,
    `Service: ${data.get('reviewService')}`,
    `Rating: ${data.get('rating')}/5`,
    `Publication consent: ${data.get('reviewConsent') ? 'Yes' : 'No'}`,
    '',
    'Review:',
    data.get('reviewText'),
    '',
    'Please verify this review before publishing.'
  ].join('\n');
  document.getElementById('reviewNote').textContent = `Your email application should open with the review addressed to ${ownerEmail}. It will not appear publicly until verified and added by the site owner.`;
  window.location.href = `mailto:${ownerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
