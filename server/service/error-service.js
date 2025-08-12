class APIError extends Error {
  constructor({code, status, details}) {
    super(details ?? "Error")
    this.code = code;
    this.status = status;
    this.details = details;
    this.name = "APIError"
  }

  toResponse() {
    return {
      code: this.code,
      status: this.status,
      details: this.details
    }
  }
}


module.exports = APIError; 