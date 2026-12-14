const express = require('express')
const upload = require('../middlewere/upload')
const { createProduct ,getProducts,getSingleProducts } = require('../controller/productController')
const router = express.Router()

router.post('/create',upload.array('images', 5),createProduct)
router.get('/get-all',getProducts)
router.get('/get-single/:id',getSingleProducts)

module.exports = router
