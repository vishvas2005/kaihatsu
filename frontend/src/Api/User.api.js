import api from './Axios'

export const getMyProfile = () =>{
    return api.get('/users/me')
}

export const getUserProfile = (id) => api.get(`/user/${id}`);

export const getUserPosts = (id) => api.get(`/post/user/${id}`);

export const followUser = (id) => api.put(`/user/follow/${id}`);

export const unfollowUser = (id) => api.put(`/user/unfollow/${id}`);