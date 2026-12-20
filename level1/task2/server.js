const express = require('express');
const path = require('path');
const app = express();
const basePort = Number(process.env.PORT) || 3000;
const registrations = []; // Deliberately temporary, in-memory storage for this task.
const courses = ['Full Stack Development', 'Frontend Development', 'Backend Development', 'Data Science', 'Artificial Intelligence'];
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

function validate(body) {
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const course = String(body.course || '').trim();
  const errors = {};
  if (name.length < 2 || name.length > 60) errors.name = 'Use 2 to 60 characters for your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (!courses.includes(course)) errors.course = 'Select one course.';
  if (body.consent !== 'yes') errors.consent = 'Please confirm that your details are correct.';
  return { values: { name, email, course, consent: body.consent === 'yes' }, errors };
}
app.get('/', (req, res) => res.render('index', { values: {}, errors: {}, saved: false, courses }));
app.post('/register', (req, res) => {
  const { values, errors } = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).render('index', { values, errors, saved: false, courses });
  const registration = { id: registrations.length + 1, name: values.name, email: values.email, course: values.course };
  registrations.push(registration);
  return res.render('index', { values: {}, errors: {}, saved: true, registration, courses });
});
function listenOnAvailablePort(port = basePort) {
  const server = app.listen(port, () => console.log(`Task 2 ready at http://localhost:${port}`));
  server.on('error', error => {
    if (error.code === 'EADDRINUSE' && port < basePort + 10) return listenOnAvailablePort(port + 1);
    console.error(error);
    process.exit(1);
  });
}
listenOnAvailablePort();
