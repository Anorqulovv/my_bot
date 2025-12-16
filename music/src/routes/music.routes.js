import { Router } from "express";

import controller from '../controller/music.controller.js'
import {validator}  from '../middlewares/validation-handle.js'
import musicValid from '../validation/music.validation.js'

const route = Router();

route
    .post('/', validator(musicValid.create), controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .patch('/:id', validator(musicValid.update), controller.update)
    .delete('/:id',controller.remove)

export default route;