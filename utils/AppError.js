export class AppError extends Error {
    constructor(message, statusCode, statusText){
        super();
        this.message = message, 
        this.statusCode = statusCode, 
        this.statusText = statusText
    }

    // create(message, statusCode, statusText) {
    //     this.message = message, 
    //     this.statusCode = statusCode, 
    //     this.statusText = statusText
    // }
}

export default AppError