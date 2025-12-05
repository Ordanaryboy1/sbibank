const cors = require('cors')
const express = require('express');
const app = express();
const port = 5000;
app.use(express.json());
app.use(cors())
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Banking System API',
      version: '1.0.0',
      description: 'API documentation for Accounts module',
    },
    servers:{
        url:"http://localhost:5000"
    },
  },
  apis: ['./Routes/Accounts/Accounts.js'], 
};

app.use('/testing', swaggerUi.serve, swaggerUi.setup(swaggerJsdoc(options)));
app.listen(port, () =>{
console.log(`server is running on ${port} port`);
});


const Details = require('./Routes/Details/Details');
app.use('/', Details)

const Accounts = require('./Routes/Accounts/Accounts');
app.use('/', Accounts)


app.listen(port, () => {
console.log(`server is running on port ${port}`)
});


