export const validate = (scheme) => (req, res, next) => {
    const {error, value} = scheme.validate(req.body, {
        abortEarly: false,
        allowUnknown: false,
        stripUnknown: true
    });
    if (error) return next(error);
    req.validated = value;
    next();
};
export const validateQuery = (scheme) => (req, res, next) => {
    const {error, value} = scheme.validate(req.query, {
        abortEarly: false,
        allowUnknown: false,
        stripUnknown: true
    });
    if (error) return next(error);
    req.validated = value;
    next();
};