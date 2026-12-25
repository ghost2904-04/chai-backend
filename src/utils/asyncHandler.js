const asyncHandler=(requestHandler)=>{
     (req,res,next)=>{
        Promise.resolve(requestHandler(req,res,next))
        .catch((err)=>next(err))
}
}
//learn abt this properly
//this is a middleware which is used to handle the errors in the async functions nd all


export {asyncHandler}


//step by step how the below line got written
// const asyncHandler=()=>{}
// const asyncHandler=(func)=>{()=>{}}
// const asyncHandler=(func)=>async ()=>{}



// const asyncHandler= (fn)=> async (req,res,next)=>{// here next is in the params coz if we use middleware then in order to direct the response to the next middleware we use this
//     try{
//         await fn(req,res,next);
        
//     }catch(error){
//         res.status(err.code || 500).json({//.json response is sent so dat its easier for frontend people to understand the error
//             success:false,
//             message: err.message
//         })
//     }


//in above 2 ways asynchandler has been setup or idk how or what to say in here

//so why this file is created
//this file is created so dat we can handle the errors in the async functions properly nd all
//what kind of errors?
