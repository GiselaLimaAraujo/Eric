const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('ok!');
})


const estudantes = [
    {id: 1, nome: 'Fulana', idade: 17},
    {id: 2, nome: 'Ciclana', idade: 19},
    {id: 3, nome: 'Beltrana', idade: 27},
];

app.get('/estudante/:id', (req, res) => {
    let id = parseInt(req.params.id);
    let estudante = estudantes[id - 1];

    if (estudante) {
        res.send('Nome: '+estudante.nome + ' - ' +'Idade: '+ estudante.idade);
    }else{
        res.send('Estudante não encontrado');
    }
})


app.listen(3000, () => {
    console.log('Servidor em execução...');
});