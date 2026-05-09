const express = require('express');
const router = express.Router();
const ordersController = require('../../controllers/ordersController');
const ROLES_LIST = require('../../config/roles_list');
const verifyRoles = require('../../middleware/verifyRoles');
const verifyJWT=require('../../middleware/verifyJWT');

router.route('/')
    .get(verifyJWT, verifyRoles(ROLES_LIST.Admin, ROLES_LIST.User), ordersController.getAllOrders)
    .post(ordersController.createNewOrder)
    .put(verifyJWT, verifyRoles(ROLES_LIST.Admin), ordersController.updateOrder)
    .delete(verifyJWT, verifyRoles(ROLES_LIST.Admin), ordersController.deleteOrder);

router.route('/:id')
    .get(verifyJWT, verifyRoles(ROLES_LIST.Admin, ROLES_LIST.User), ordersController.getOrder);

module.exports = router;
