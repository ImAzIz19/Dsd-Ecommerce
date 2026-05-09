const express = require('express');
const router = express.Router();
const productsController = require('../../controllers/productsController');
const ROLES_LIST = require('../../config/roles_list');
const verifyRoles = require('../../middleware/verifyRoles');
const verifyJWT=require('../../middleware/verifyJWT');
router.route('/')
    .get(productsController.getAllProducts)
    .post(verifyJWT,verifyRoles(ROLES_LIST.Admin),productsController.createNewProduct)
    .put(verifyJWT,verifyRoles(ROLES_LIST.Admin),productsController.updateProduct)
    .delete(verifyJWT,verifyRoles(ROLES_LIST.Admin),productsController.deleteProduct);

router.route('/:id')
    .get(productsController.getProduct);

router.route('/name/:name')
    .get(productsController.getProductByName);

    module.exports = router;