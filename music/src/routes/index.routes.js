import { Router } from "express";

import adminRouter from './admin.routes.js'
import albomRouter from './albom.routes.js'
import musicRouter from './music.routes.js'

const router = Router();

router
    .use('/admin',adminRouter)
    .use('/albom', albomRouter)
    .use('/music', musicRouter)

export default router;