import { catchAsync } from "../middlewares/catch-async.js";
import Albom from '../schemas/albom.schema.js'
import { ApiError } from "../utils/custom-error.js";
import { successRes } from "../utils/success-response.js";
import {BaseController} from './base.controller.js'

class AlbomController extends BaseController{
    create = catchAsync(async(req,res)=>{
        const { name } = req.body
        await this._isExist({ name }, 'Albom')
        const albom = await Albom.create(req.body)
        return successRes(res,albom,201)
    })

    update = catchAsync(async(req,res)=>{
        const id = req.params?.id
        await this._getById(id)
        const {name} = req.body
        if(name){
            const existsAlbom = await Albom.findOne({name})
            if(existsAlbom && existsAlbom.id != id){
                throw new ApiError('Albom name already exists', 409);
            }
        }
        const albom = await Albom.findByIdAndUpdate(id, req.body, {new: true})
        return successRes(res,albom)
    })
}

export default new AlbomController(Albom,'music')