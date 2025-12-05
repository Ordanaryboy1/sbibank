const connection = require('../../Model/db');

const get= (req, res) => {
    let query = 'SELECT * FROM accounts';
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
    const query = 'INSERT INTO accounts SET ?';
    connection.query(query, data, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};

  const deleteacc = (req, res) => {
    const data = req.params.acc_id
    const query = 'DELETE FROM accounts WHERE acc_id = ?';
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
    const data =[ req.body.balance, req.params.acc_id ]
    const query = 'UPDATE accounts SET balance = ? WHERE acc_id = ?';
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
    const data = [  req.body.customer_id, req.body.acc_num,  req.params.acc_id];
    
    const query = 'UPDATE accounts SET customer_id = ?, acc_num = ? WHERE acc_id = ?';
    connection.query(query, data,function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};


module.exports = {get, post, deleteacc, patch, put}