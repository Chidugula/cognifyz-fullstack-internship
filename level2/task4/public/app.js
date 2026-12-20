const app = document.querySelector('#app');
const routes = { '/': 'home-template', '/apply': 'apply-template', '/success': 'success-template' };
let applicantName = '';
let applicantCourse = '';

function navigate(path) {
  const route = routes[path] ? path : '/';
  history.pushState({}, '', route);
  render(route);
}
function render(path = location.pathname) {
  const route = routes[path] ? path : '/';
  app.replaceChildren(document.querySelector(`#${routes[route]}`).content.cloneNode(true));
  app.focus({ preventScroll: true });
  if (route === '/apply') bindApplicationForm();
  if (route === '/success') document.querySelector('#success-copy').textContent = `Thanks, ${applicantName}. Your application for ${applicantCourse} has been received.`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-link]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate(link.getAttribute('href'));
});
window.addEventListener('popstate', () => render());

function passwordChecks(password) {
  return {
    length: password.length >= 10,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /\d/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password)
  };
}
function bindApplicationForm() {
  const form = document.querySelector('#apply-form');
  const password = document.querySelector('#password');
  password.addEventListener('input', () => {
    const checks = passwordChecks(password.value);
    let count = 0;
    Object.entries(checks).forEach(([key, passed]) => {
      document.querySelector(`[data-rule="${key}"]`).classList.toggle('passed', passed);
      if (passed) count += 1;
    });
    document.querySelectorAll('.strength span').forEach((bar, index) => bar.classList.toggle('filled', index < Math.ceil(count * 4 / 5)));
    document.querySelector('.strength').dataset.level = count < 3 ? 'low' : count < 5 ? 'medium' : 'strong';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    data.course = formData.get('course') || '';
    const localErrors = {};
    if (data.name.trim().length < 2 || data.name.trim().length > 60) localErrors.name = 'Use 2 to 60 characters for your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) localErrors.email = 'Enter a valid email address.';
    if (!data.course) localErrors.course = 'Select one course.';
    if (Object.values(passwordChecks(data.password)).some(value => !value)) localErrors.password = 'Meet every password strength rule.';
    showErrors(localErrors);
    if (Object.keys(localErrors).length) return;
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    submit.firstChild.textContent = 'Sending… ';
    document.querySelector('#form-error').textContent = '';
    try {
      const response = await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) { showErrors(result.errors || {}); return; }
      applicantName = result.registration.name;
      applicantCourse = result.registration.course;
      navigate('/success');
    } catch {
      document.querySelector('#form-error').textContent = 'Could not reach the server. Please try again.';
    } finally {
      if (document.body.contains(submit)) { submit.disabled = false; submit.firstChild.textContent = 'Send application '; }
    }
  });
}
function showErrors(errors) {
  document.querySelectorAll('[data-error]').forEach(element => { element.textContent = errors[element.dataset.error] || ''; });
  Object.keys(errors).forEach(key => document.querySelector(`[name="${key}"]`)?.setAttribute('aria-invalid', 'true'));
  document.querySelectorAll('[name]').forEach(field => { if (!errors[field.name]) field.removeAttribute('aria-invalid'); });
  const first = Object.keys(errors)[0];
  if (first) document.querySelector(`[name="${first}"]`)?.focus();
}
render();
