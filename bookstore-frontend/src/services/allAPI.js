import commonAPI from "./commonapi"
import serverURL from "./serverURL"

//register api : auth componet calls the api when the reg button clicks
export const registerAPI = async(userDetails)=>{
    return await commonAPI("POST",`${serverURL}/register`,userDetails)
}

export const loginAPI = async(userDetails)=>{
    return await commonAPI("POST",`${serverURL}/login`,userDetails)
}