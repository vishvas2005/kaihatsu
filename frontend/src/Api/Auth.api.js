import api from "./Axios";

export const registeruser = (data) =>{
    return api.post("/auth/register" , data)
};
export const loginuser = (data) =>{
    return api.post("/auth/login" ,data)
};
export const logoutUser = () => {
    return api.post("/auth/logout");
  };
export const getprofile  = () =>{
    return api.get("/users/me")
}