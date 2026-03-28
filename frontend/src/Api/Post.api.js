import api from "./Axios";

export const getFeed = () =>{
    return api.get('/post/feed')
};

export const likepost = (id) =>{
    return api.put(`/post/${id}/like`)
};

export const unlikepost = (id) =>{
    return api.put(`/post/${id}/unlike`)
}

export const commentpost = (id , text) =>{
    return api.post(`/post/${id}/comment`,{text})
}

export const createPost = (data) =>{
    return api.post('/post' , data)
}