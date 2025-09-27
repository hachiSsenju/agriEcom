import {api} from "./api"



export const login = async (email : string | null , password : string | null) => {
const reponse = await api.post('/login',{
    _username: email,
    _password: password
});
return reponse.data;

} 