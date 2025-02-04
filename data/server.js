const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors'); 
const app = express();


app.use(cors());
app.use(express.json()); 

// Receives 'req' and returns 'res
// Item sorting = displays the last saved item at the top of the list
app.get('/dados', (req, res) => {
  const filePath = path.join(__dirname, 'db.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Error reading the JSON file' });
    }
    try {
      let dados = JSON.parse(data);
      Object.keys(req.query).forEach(param => {
        const valorFiltro = req.query[param].toLowerCase();
        dados = dados.filter(item => item[param]?.toLowerCase().includes(valorFiltro));
      });
      const orderedData = dados.sort((a, b) => b.id - a.id);
      res.json(orderedData)
    } catch (e) {
      return res.status(500).json({ error: 'Error processing JSON' });
    }
  });
});


// Adds a PUT method to update an item
app.put('/dados/:id', (req, res) => {
  const filePath = path.join(__dirname, 'db.json');
  const { id } = req.params; 
  const updatedData = req.body;
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Error reading the JSON file' });
    }
    try {
      let dados = JSON.parse(data);
      let itemIndex = dados.findIndex(item => item.id === parseInt(id));
      if (itemIndex === -1) {
        return res.status(404).json({ error: 'Item not found' });
      }
      dados[itemIndex] = { ...dados[itemIndex], ...updatedData };
      fs.writeFile(filePath, JSON.stringify(dados, null, 2), 'utf8', (err) => {
        if (err) {
          return res.status(500).json({ error: 'Error saving the JSON file' });
        }
        res.json({ message: 'Item successfully updated' });
      });

    } catch (e) {
      return res.status(500).json({ error: 'Error processing JSON' });
    }
  });
});



// Saves a new item with id = last id + 1
app.post('/dados', (req, res) => {
  const filePath = path.join(__dirname, 'db.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Error reading the JSON file' });
    }
    try {
      const dados = JSON.parse(data);
      const novoItem = req.body;
      const maxId = dados.length > 0 ? Math.max(...dados.map(item => Number(item.id))) : 0;
      novoItem.id = maxId + 1; 
      dados.push(novoItem);
      fs.writeFile(filePath, JSON.stringify(dados, null, 2), (err) => {
        if (err) {
          return res.status(500).json({ error: 'Error saving the JSON file' });
        }
        res.status(201).json(novoItem);
      });
    } catch (error) {
      return res.status(500).json({ error: 'Error processing JSON' });
    }
  });
});

// Deletes an item filtered by the received id
app.delete('/dados/:id', (req, res) => {
  const filePath = path.join(__dirname, 'db.json');
  const { id } = req.params; 
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Error reading the JSON file' });
    }
    try {
      let jsonData = JSON.parse(data); 
      const itemIndex = jsonData.findIndex(item => item.id == id);
      if (itemIndex === -1) {
        return res.status(404).json({ error: 'Item not found' });
      }
      const deletedItem = jsonData.splice(itemIndex, 1)[0];
      fs.writeFile(filePath, JSON.stringify(jsonData, null, 2), 'utf8', (writeErr) => {
        if (writeErr) {
          return res.status(500).json({ error: 'Error saving Json' });
        }
        res.json({ message: 'Item successfully deleted', deletedItem });
      });
    } catch (parseErr) {
      res.status(500).json({ error: 'Error processing JSON' });
    }
  });
});


// Start the server on port 3000
app.listen(3000, () => {
  console.log('Server running at 3000 port');
});
