const joi = require('joi');


const AccountsSchema = joi.object({
acc_id: joi.string().required(),
customer_id: joi.string().required(),
acc_num: joi.string().required(),
balance: joi.number().required()


});




const validateSchema = (req, res, next) => {
    const {error} = AccountsSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("Added Succesfully......")
    next()
}

module.exports = validateSchema;