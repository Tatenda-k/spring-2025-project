const {StatusCodes} = require('http-status-codes');

class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.statusCode = StatusCodes.BAD_REQUEST;
  }
}

const createNotFoundError = ()=>{
  return new NotFoundError('Not Found');
}

module.exports = {NotFoundError,createNotFoundError};