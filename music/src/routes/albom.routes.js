import { Router } from "express";

import controller from '../controller/albom.controller.js'
import { validator } from '../middlewares/validation-handle.js'
import albomValid from '../validation/albom.validation.js'

const route = Router();

route
    .post('/',validator(albomValid.create), controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .patch('/:id',validator(albomValid.update),controller.update)
    .delete('/:id',controller.remove)

export default route;