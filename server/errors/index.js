const {CustomAPIError,createCustomError} = require('./custom-error')
const {NotFoundError,createNotFoundError} = require('./not-found')
const {BadRequestError, createBadRequestError} = require('./bad-request')
const {InternalServerError,createInternalServerError} = require('./internal-error')

module.exports = {
    CustomAPIError,
    NotFoundError,
    BadRequestError,
    InternalServerError,
    createCustomError,
    createInternalServerError,
    createBadRequestError,

}