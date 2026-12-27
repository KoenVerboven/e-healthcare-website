import { UserDTO } from "../../user/models/userDTO.model";
export interface AuthResponseData{
    id: string;
    userName: string;
    name: string;
    email:string;
    role: string;
    token: string;
}