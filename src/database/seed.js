const db = require("./db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      category TEXT,
      price REAL
    )
  `);

  const stmt = db.prepare(
    "INSERT INTO products (name, category, price) VALUES (?, ?, ?)"
  );

  const products = [
    ["Mouse Gamer", "Periféricos", 120],
    ["Teclado Mecânico", "Periféricos", 300],
    ['Monitor 24"', "Monitores", 900],
    ["Notebook Dell", "Computadores", 3500],
    ["Notebook Lenovo", "Computadores", 3200],
    ["Headset", "Periféricos", 250],
    ["Mousepad", "Periféricos", 50],
    ['Monitor 27"', "Monitores", 1400],
    ["Cadeira Gamer", "Móveis", 1100],
    ["Mesa Escritório", "Móveis", 800],
  ];

  products.forEach((p) => stmt.run(p));

  stmt.finalize();
});

console.log("Banco populado com sucesso!");
