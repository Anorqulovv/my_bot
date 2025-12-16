import Joi from "joi";


class AlbomValidator{
    create(data){
        const albom = Joi.object({
            name: Joi.string().min(3).required(),
            artist: Joi.string().optional()
        })
        return albom.validate(data)
    }

    update(data){
        const albom = Joi.object({
            name: Joi.string().min(3).required(),
            artist: Joi.string().optional()
        })
        return albom.validate(data)
    }
}


export default new AlbomValidator();