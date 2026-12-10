const mongoose = require('mongoose')

const productSchema =new mongoose.Schema({
    title : {
        type : String
    },
    description : {
        type : String
    },
       price : {
        type : Number
    },
       image : [String]
})

module.exports = mongoose.model('Product', productSchema)