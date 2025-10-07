class BadRequestError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

const createBadRequestError = (msg)=>{
  return new BadRequestError(msg,400);
}

module.exports = {BadRequestError,createBadRequestError};