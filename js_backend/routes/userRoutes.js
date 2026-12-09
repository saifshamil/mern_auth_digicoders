const express = require('express')

const {createUser, loginUser, getsingleUser, updateUser, deleteUser} = require('../controller/userController')

const router = express.Router()
const auth = require('../middlewere/auth')

router.post('/create',createUser)
router.post('/login',loginUser)
router.post('/get-single',auth,getsingleUser)
router.put('/update',auth,updateUser)
router.delete('/delete',auth,deleteUser)

module.exports = router