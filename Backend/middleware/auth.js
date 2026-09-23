// import jwt from 'jsonwebtoken'

// const auth = async(request,response,next)=>{
//     try {
//         const token = request.cookies.accessToken || request?.headers?.authorization?.split(" ")[1]

//         console.log("TOKEN:", token)
//         console.log("SECRET:", process.env.SECRET_KEY_ACCESS_TOKEN)
       
//         if(!token){
//             return response.status(401).json({
//                 message : "Provide token"
//             })
//         }

//         const decode = await jwt.verify(token,process.env.SECRET_KEY_ACCESS_TOKEN)

//         if(!decode){
//             return response.status(401).json({
//                 message : "unauthorized access",
//                 error : true,
//                 success : false
//             })
//         }

//         request.userId = decode.id

//         next()

//     } catch (error) {
//         return response.status(500).json({
//             message : "You have not login",///error.message || error,
//             error : true,
//             success : false
//         })
//     }
// }

// export default auth




// // import jwt from "jsonwebtoken";

// // const auth = async (request, response, next) => {
// //     try {
// //         const token =
// //             request.cookies.accessToken ||
// //             request.headers?.authorization?.split(" ")[1];

// //         console.log("Received Token:", token);

// //         if (!token) {
// //             return response.status(401).json({
// //                 message: "Provide token",
// //                 error: true,
// //                 success: false,
// //             });
// //         }

// //         const decode = jwt.verify(
// //             token,
// //             process.env.SECRET_KEY_ACCESS_TOKEN
// //         );

// //         console.log("Decoded Token:", decode);

// //         request.userId = decode.id;

// //         next();

// //     } catch (error) {
// //         console.log("Auth Error:", error);

// //         return response.status(401).json({
// //             message: error.message,
// //             error: true,
// //             success: false,
// //         });
// //     }
// // };

// // export default auth;



import jwt from 'jsonwebtoken'

const auth = async(request,response,next)=>{
    try {
        const token = request.cookies.accessToken || request?.headers?.authorization?.split(" ")[1]

        console.log("TOKEN:", token)

        if(!token){
            return response.status(401).json({
                message : "Provide token",
                error : true,
                success : false
            })
        }

        const decode = jwt.verify(
            token,
            process.env.SECRET_KEY_ACCESS_TOKEN
        )

        if(!decode){
            return response.status(401).json({
                message : "unauthorized access",
                error : true,
                success : false
            })
        }

        request.userId = decode.id

        next()

    } catch(error) {

        console.log("Auth Error:", error)

        return response.status(401).json({
            message : error.message || "You have not login",
            error : true,
            success : false
        })
    }
}

export default auth