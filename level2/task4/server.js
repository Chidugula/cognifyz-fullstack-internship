const express = require('express');
const path = require('path');
const app = express();
const basePort = Number(process.env.PORT) || 3000;
const registrations = [];
const courses = ['Full Stack Development', 'Frontend Development', 'Backend Development', 'Data Science', 'Artificial Intelligence'];
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => res.render('index'));
app.post('/api/register', (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim();
  const password = String(req.body.password || '');
  const course = String(req.body.course || '').trim();
  const errors = {};
  if (name.length < 2 || name.length > 60) errors.name = 'Name must contain 2 to 60 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (password.length < 10 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) errors.password = 'Password must meet all four strength rules.';
  if (!courses.includes(course)) errors.course = 'Select one course.';
  if (Object.keys(errors).length) return res.status(400).json({ errors });
  const entry = { id: registrations.length + 1, name, email, course };
  registrations.push(entry);
  return res.status(201).json({ registration: entry });
});
function listenOnAvailablePort(port = basePort) {
  const server = app.listen(port, () => console.log(`Task 4 ready at http://localhost:${port}`));
  server.on('error', error => {
    if (error.code === 'EADDRINUSE' && port < basePort + 10) return listenOnAvailablePort(port + 1);
    console.error(error);
    process.exit(1);
  });
}
listenOnAvailablePort();
