class ApiError extends Error {
    constructor(
        statusCode,
        message= "Something went wrong",
        errors = [],
        stack = ""
    ){
        super(message)
        this.statusCode = statusCode
        this.data = null
        this.message = message
        this.success = false
        this.errors = errors
        
        
        if(statck){
            this.statck = this.statck
        }else{
            Error.catureStackTrace(this, this.contructor)
        }
    }
}

export {ApiError}