import Joi from 'joi';
export const notePayloadScheme = Joi.object({
    title: Joi.string().required().max(50),
    body: Joi.string().required(),
    tags: Joi.array().items(Joi.string()).required()
});
export const noteQueryScheme = Joi.object({
    title: Joi.string().empty()
});