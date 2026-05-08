import { AuthResponse, LoginPayload,   } from "../types/auth.types";
export const loginCall = async(payload:LoginPayload):Promise<AuthResponse>=>{
    await new Promise((resolve)=>setTimeout(resolve,1000))
    if(  payload.email==='nishapal0309@gmail.com' && 
        payload.password==='Saas@1234'){
            return (
                {
                    token:"fake-jwt-token",
                    userId:3
                }
            )
        }
    else {
        throw new Error("Invalid Email or password")
    }
}