class InternalServerError extends Error {
  constructor() {
    super('Internal Server Error');
    this.statusCode = 500;
  }
}

const createInternalServerError = ()=>{
  // console.log('returning error');
  return new InternalServerError();
}

module.exports ={ InternalServerError,createInternalServerError};