import Joi from "joi";

class MusicValidator{
    create(data){
        const music = Joi.object({
            title: Joi.string().required(),
            artist: Joi.string().optional(),
            url: Joi.string().required(),
            albom: Joi.string().hex().length(24).required()
        });
        return music.validate(data)
    }

    update(data){
        const music = Joi.object({
            title: Joi.string().optional(),
            artist: Joi.string().optional(),
            url: Joi.string().optional(),
            albom: Joi.string().hex().length(24).optional()
        });
        return music.validate(data)
    }
}

export default new MusicValidator();