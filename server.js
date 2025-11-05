// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 7890;

// Middlewares
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS, images, index.html)
app.use(express.static(path.join(__dirname, 'static')));

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes

// Movies page
app.get('/movies', (req, res) => {
  const movies = [
    { title: 'Attack on Titan', img: '/images/movies/aot.jpg' },
    { title: 'Haikyuu!!', img: '/images/movies/haikyuu.jpg' },
    { title: 'Jujutsu Kaisen', img: '/images/movies/jutsukaisen.jpg' },
    { title: 'Solo Leveling', img: '/images/movies/solevel.jpg' },
    { title: 'Tokyo Revengers', img: '/images/movies/tokrev.jpg' }
  ];
  res.render('movies', { movies });
});

// Theaters page
app.get('/theaters', (req, res) => {
  const theaters = [
    { name: 'Pacific Cinema', img: '/images/theaters/pacific.jpg', address: 'Km 111 Maharlika Highway, Cabanatuan City' },
    { name: 'SM City Cabanatuan Cinema', img: '/images/theaters/smcab.jpg', address: 'Brgy. H. Concepcion, Maharlika Highway, Cabanatuan City' },
    { name: 'Megacenter Cinema', img: '/images/theaters/megacenter.jpg', address: 'Gen. Tinio Street, Brgy. San Roque Norte, Cabanatuan City' }
  ];
  res.render('theaters', { theaters });
});

// New movie form
app.get('/movies/new', (req, res) => {
  res.render('movies_new');
});

// -------- Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
