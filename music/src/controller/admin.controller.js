import { BaseController } from "./base.controller.js";
import Admin from '../schemas/users.schema.js'
import { catchAsync } from '../middlewares/catch-async.js';
import crypto from '../utils/crypto.js';
import { successRes } from '../utils/success-response.js';
import { Roles } from '../enums/index.js';
import { ApiError } from '../utils/custom-error.js';


class AdminController extends BaseController{
    create = catchAsync(async(req,res)=>{
        const { email, password } = req.body;
        await this._isExist({ email }, 'Email address');
        const hashedPassword = await crypto.decode(password)
        delete req.body?.password
        const newAdmin = await Admin.create({
            ...req.body,
            hashedPassword,
            role: Roles.ADMIN
        })
        return successRes(res, newAdmin,201)
    })

    update = catchAsync(async ( req, res )=>{
        const id = req.params?.id;
        const admin = await this._getById(id);
        const { username,email, password } = req.body;
        if(username){
            const existsUsername = await Admin.findOne({ username })
            if(existsUsername && existsUsername.id != id){
                throw new ApiError('Username already exists', 409);
            }
        }
        if(email){
            const existsEmail = await Admin.findOne({ email })
            if(existsEmail && existsEmail.id != id){
                throw new ApiError('Email address already exists', 409);
            }
        }

        let hashedPassword = admin.hashedPassword;
        if(password){
            hashedPassword = await crypto.decode(password)
            delete req.body?.password
        }
        const newAdmin = await Admin.findByIdAndUpdate(
            id,
            {
                ...req.body,
                hashedPassword,
                role: Roles.ADMIN
            },
            { new: true }
        );
        
        return successRes(res,newAdmin)
    })
}


export default new AdminController(Admin)