class APIErrors extends Error{//why do we extend the Error class? so dat we can use the properties of the Error class in our custom error class
    constructor(
        statusCode,
        message="Something went wrong",
        errors=[],
        stack=""
    ){
        super(message)
        this.statusCode=statusCode
        this.data=null//why is it null? coz we will set it later when we will use this class
        this.errors=errors
        this.message=message
        this.success=false//becoz api should return success false when there is an error

    }
}

export {APIErrors}