const Product = require('../model/productsModel')

const createProduct = async (req, res) => {
    try {
        const { title, description, price } = req.body ?? {}
        const parsedPrice = Number(price)

        if (!title?.trim() || !description?.trim() || !Number.isFinite(parsedPrice)) {
            return res.status(400).json({
                msg: 'Title, description, and a valid price are required'
            })
        }

        const product = await Product.create({
            title: title.trim(),
            description: description.trim(),
            price: parsedPrice,
            image: (req.files ?? []).map(file => file.filename)
        })

        return res.status(201).json({
            msg: 'Product created successfully',
            product
        })
    } catch (error) {
        console.error('Create product failed:', error)

        if (error?.name === 'ValidationError' || error?.name === 'CastError') {
            return res.status(400).json({ msg: 'Invalid product details' })
        }

        return res.status(500).json({ msg: 'Unable to create product' })
    }
}

const getProducts = async (req, res) => {
    try {
        const product = await Product.find()
        return res.status(200).json({
            msg: 'Products found',
            product
        })
    } catch (error) {
        console.error('Get products failed:', error)
        return res.status(500).json({ msg: 'Unable to fetch products' })
    }
}

const getSingleProducts = async (req, res) => {
    try {
        const { id } = req.params
        const product = await Product.findById(id)

        if (!product) {
            return res.status(404).json({ msg: 'Product not found' })
        }

        return res.status(200).json({
            msg: 'Product found',
            product
        })
    } catch (error) {
        return res.status(500).json({ msg: 'Server Error', error })
    }
}

module.exports = { createProduct, getProducts, getSingleProducts }