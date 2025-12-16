import Joi from "joi";


class UserValidator{
    static passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    create(data){
        const user = Joi.object({
            username: Joi.string().required(),
            email: Joi.string().email().required(),
            password: Joi.string().regex(UserValidator.passwordRegex).required(),
            image: Joi.string().optional()
        })
        return user.validate(data)
    }

    update(data){
        const user = Joi.object({
            username: Joi.string().optional(),
            email: Joi.string().email().optional(),
            password: Joi.string().regex(UserValidator.passwordRegex).optional(),
            image: Joi.string().optional()
        })
        return user.validate(data)
    }

    signin(data){
        const user = Joi.object({
            email: Joi.string().required(),
            password: Joi.string().required()
        })
        return user.validate(data)
    }

    confirmOTP(data){
        const user = Joi.object({
            email: Joi.string().required(),
            otp: Joi.string().required()
        })
        return user.validate(data)
    }
}


export default new UserValidator();

