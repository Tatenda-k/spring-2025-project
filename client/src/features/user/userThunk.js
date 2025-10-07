import axios from 'axios';

import {logoutUser } from './userSlice';

const checkLoginStatus=(error,dispatch)=>{
    console.log(error.response.status,'checking login status');

    if(error.response.status === 401){
        console.log('logging out artist in thunk');
       dispatch(logoutUser());   
    }
}


export const  updateUserInfoThunk = async ({city,country,state},thunkAPI) => {
    try{
        console.log('updating user');
       await axios.patch('/api/v1/update/updateUser',{city,country,state});
        console.log('done'); 

       return {city,country,State:state};
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
}


export const registerUserThunk = async( user, thunkAPI) =>{
    try{
        console.log(user,"user");
        const{username,email,password}= user;
        let role = 'user';
        const resp = await axios.post('api/v1/auth/register',{username, email,password,role});   
        return resp.data;
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
    
}
export const loginUserThunk = async( user, thunkAPI) =>{
    try{
        const{username,email,password}= user;
        let role = 'user';
        console.log("trying to log in");
        const resp = await axios.post('api/v1/auth/login',{username, email,password,role});   
        console.log("response received"); 
        return resp.data;
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
    
}

export const  logoutUserThunk = async(thunkAPI)=>{
        // removeUserFromLocalStorage();
        try{
            console.log('logging out user in thunk');
            // const resp = await axios.post('api/v1/auth/logout',{});   
            // console.log(resp.data);
            
        await axios.post('/api/v1/auth/logout',{});
        return {}   

        }
        catch(error){
            console.log(error);
            return thunkAPI.rejectWithValue(error.response.data.message);
        }
        
    }

export const updateUserNameThunk = async(username,thunkAPI) =>{
    console.log('updating user name in thunk',username);
    try{
        console.log('updating name');
        const resp = await axios.patch('/api/v1/update/updateUserName',{username});
        return resp.data;
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
}

export const updateUserEmailThunk = async(email,thunkAPI) =>{
    console.log('updating user name in thunk',email);
    try{
        console.log('updating name');
        const resp = await axios.patch('/api/v1/update/updateEmail',{email});
        return resp.data;
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
}



export const fetchArtistThunk = (id) => async (dispatch) => {

}

export const fetchEventsThunk = (id) => async (dispatch) => {

}

export const fetchNotificationsThunk = (id) => async (dispatch) => {

}

export const updateUserImageThunk = async(image,thunkAPI)=>{
      let formdata = new FormData();
      formdata.append("image",image);

    try {
         const resp = await axios.patch('/api/v1/images/profilePicture',formdata,{} );
         return resp.data;
    } catch (error) {
        // console.log(error,"error");
        checkLoginStatus(error,thunkAPI.dispatch);
        return thunkAPI.rejectWithValue(error.response.data.message);
        
    }
}