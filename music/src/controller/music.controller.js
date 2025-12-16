import Music from '../schemas/music.schema.js'
import { BaseController } from './base.controller.js'

class MusicController extends BaseController{
}

export default new MusicController(Music, 'albom')