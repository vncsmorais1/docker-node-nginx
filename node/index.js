const express = require('express');
const mysql = require('mysql');

const app = express();
const port = 3000;

const config = {
  host: 'db',
  user: 'root',
  password: 'root',
  database: 'nodedb'
};

const connection = mysql.createConnection(config);

// garante que a tabela exista
connection.query(`CREATE TABLE IF NOT EXISTS people(id INT AUTO_INCREMENT, name VARCHAR(255), PRIMARY KEY(id))`);

// insere um nome sempre que acessa
app.get('/', (req, res) => {
  const name = 'Full Cycle Rocks!';
  connection.query(`INSERT INTO people(name) values('${name}')`);
  connection.query(`SELECT name FROM people`, (err, results) => {
    if (err) throw err;

    let response = '<h1>Full Cycle Rocks!</h1>';
    response += '<ul>';
    results.forEach(person => {
      response += `<li>${person.name}</li>`;
    });
    response += '</ul>';

    res.send(response);
  });
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
