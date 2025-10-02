const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const session = require('express-session');

const app = express();
const port = process.env.PORT || 3000;

app.use(session({ secret: 'mi-secreto', resave: false, saveUninitialized: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let products = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/products.json'), 'utf8'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log(`Contacto recibido: Nombre=${name}, Email=${email}, Mensaje=${message}`);
  res.json({ success: true, message: 'Mensaje enviado exitosamente!' });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    req.session.user = email;
    res.json({ success: true, message: 'Login exitoso!' });
  } else {
    res.json({ success: false, message: 'Credenciales inválidas.' });
  }
});

app.post('/api/register', (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    req.session.user = email;
    res.json({ success: true, message: 'Registrado exitosamente!' });
  } else {
    res.json({ success: false, message: 'Datos inválidos.' });
  }
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});