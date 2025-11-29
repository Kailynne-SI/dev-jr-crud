const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.json());


const db = new sqlite3.Database('./database.db', (err) => {
    if (err) {
        console.error("Erro ao conectar ao BD:", err.message);
    } else {
        console.log("Conectado ao banco de dados SQLite.");
     
        db.run(`
            CREATE TABLE IF NOT EXISTS produtos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                preco REAL NOT NULL
            )
        `, (err) => {
            if (err) console.error("Erro ao criar tabela:", err.message);
            else console.log("Tabela 'produtos' pronta.");
        });
    }
});



app.get('/produtos', (req, res) => {
    const sql = 'SELECT * FROM produtos ORDER BY id DESC';
    
   
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ "error": err.message });
            return;
        }
        res.json({
            message: "Produtos listados com sucesso",
            data: rows
        });
    });
});


app.post('/produtos', (req, res) => {
    const { nome, preco } = req.body;


    if (!nome || !preco) {
        res.status(400).json({ "error": "Nome e Preço são obrigatórios." });
        return;
    }

    const sql = `INSERT INTO produtos (nome, preco) VALUES (?, ?)`;
    
   
    db.run(sql, [nome, preco], function (err) {
        if (err) {
            res.status(500).json({ "error": err.message });
            return;
        }
      
        res.status(201).json({
            message: "Produto adicionado com sucesso",
            id: this.lastID,
            nome,
            preco
        });
    });
});



app.listen(PORT, () => {
    console.log(`Servidor Backend rodando em http://localhost:${PORT}`);
    console.log("Abra o arquivo index.html no seu navegador para acessar o Frontend.");
});