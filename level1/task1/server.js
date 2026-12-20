const express = require('express');
const path = require('path');

const app = express();
const basePort = Number(process.env.PORT) || 3000;
const courses = ['Full Stack Development', 'Frontend Development', 'Backend Development', 'Data Science', 'Artificial Intelligence'];
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.render('index', { result: null, courses }));
app.post('/register', (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim();
  const course = String(req.body.course || '').trim();
  if (!name || !email || !courses.includes(course)) return res.status(400).render('index', { result: { error: 'Enter your name and email, then select one course.' }, courses });
  return res.render('index', { result: { name, email, course }, courses });
});
function listenOnAvailablePort(port = basePort) {
  const server = app.listen(port, () => console.log(`Task 1 ready at http://localhost:${port}`));
  server.on('error', error => {
    if (error.code === 'EADDRINUSE' && port < basePort + 10) return listenOnAvailablePort(port + 1);
    console.error(error);
    process.exit(1);
  });
}
listenOnAvailablePort();
