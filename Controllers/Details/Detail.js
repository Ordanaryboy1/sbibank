const connection = require('../../Model/db');

const get= (req, res) => {
    let query = 'SELECT * FROM details';
    connection.query(query, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


const post = (req, res) => {
    const data = req.body;
    const query = 'INSERT INTO details SET ?';
    connection.query(query, data, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};

const deletedet= (req, res) => {
    const data = req.params.id
    const query = 'DELETE FROM details WHERE id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};

const patch = (req, res) => {
    const data =[ req.body.name,req.params.id ]
    const query = 'UPDATE details SET name = ? WHERE id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


const put = (req, res) => {
    const data = [  req.body.name, req.body.email, req.body.phoneno, req.params.id];
    
    const query = 'UPDATE details SET name= ?,email = ?, phoneno= ? WHERE id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};

module.exports ={get, post, deletedet, patch, put}