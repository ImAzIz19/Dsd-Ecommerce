const express = require('express');
const router = express.Router();
const usersController = require('../../controllers/usersController');
const ROLES_LIST = require('../../config/roles_list');
const verifyRoles = require('../../middleware/verifyRoles');
const verifyJWT = require('../../middleware/verifyJWT');

router.route('/')
    .get(verifyJWT, verifyRoles(ROLES_LIST.Admin), usersController.getAllUsers)
    .post(usersController.createNewUser)  
    .put(verifyJWT, verifyRoles(ROLES_LIST.Admin), usersController.updateUser)
    .delete(verifyJWT, verifyRoles(ROLES_LIST.Admin), usersController.deleteUser);

router.route('/:id')
    .get(verifyJWT, verifyRoles(ROLES_LIST.Admin), usersController.getUser);

module.exports = router;
