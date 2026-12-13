class ApiResponse {
  constructor(statusCode, data, message = "Success") {
    console.log("ApiResponse:", data)
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }
}

export { ApiResponse };
