import { AuthResponseData } from "../models/authResponseData.model";

export interface ApiResponse{
    httpStatusCode : string,
    isSuccess:boolean,
    errorMessages: string[],
    result:AuthResponseData
}