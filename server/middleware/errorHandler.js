const {CustomAPIError, BadRequestError, NotFoundError,InternalServerError} = require('../errors');
const errorHandlerMiddleware = (err, req, res, next) => {
    
    console.log('err',err);
    if (err instanceof CustomAPIError) {
        console.log(err.statusCode, err.message)
        return res.status(err.statusCode).json({ message: err.message })
    }
    
    if (err instanceof NotFoundError) {
        return res.status(404).json({ message: err.message })
    }

    if (err instanceof BadRequestError) {
        return res.status(400).json({ message: err.message })
    }
       if (err instanceof InternalServerError) {
        return res.status(500).json({ message:'Internal Server Error' })
    }


    return res.status(500).json({ message: 'Something went wrong, please try again' })
}

module.exports = errorHandlerMiddleware
