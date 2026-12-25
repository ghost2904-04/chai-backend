class Apiresponse {
    constructor(statusCode,data,message="Success") {
        this.statusCode=statusCode <400 ? statusCode : 200
        this.data=data
        this.message=message
        this.success=true
    }   
}