const joi = require('joi');


const DetailsSchema = joi.object({
id: joi.string().required(),
name: joi.string().required(),
email: joi.string().required(),
phoneno: joi.string().required()


});

const validateSchema = (req, res, next) => {
    const {error} = DetailsSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("Added Succesfully......")
    next()
}

module.exports = validateSchema;