const express = require('express')
const upload = require('../middlewere/upload')
const { createProduct ,getProducts} = require('../controller/productController')
const router = express.Router()

router.post('/create',upload.array('images', 5),createProduct)
router.get('/get-all',getProducts)

module.exports = router
