import { Router } from "express";

import controller from '../controller/admin.controller.js'
import authController from '../controller/auth.controller.js'
import { validator } from '../middlewares/validation-handle.js'
import adminValid from '../validation/user.validator.js'

const route = Router();

route
    .post('/', validator(adminValid.create),controller.create)
    .post('/signin', validator(adminValid.signin), authController.signIn )
    .post('/otp', validator(adminValid.confirmOTP), authController.confirmOTP )
    .post('/token',authController.getAccessToken)
    .post('/signout',authController.signOut)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .patch('/:id',validator(adminValid.update),controller.update)
    .delete('/:id',controller.remove)


export default route;
