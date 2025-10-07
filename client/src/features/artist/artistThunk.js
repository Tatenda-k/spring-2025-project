import axios from 'axios';
import {logoutArtist } from './artistSlice';

const checkLoginStatus=(error,dispatch)=>{
    console.log(error.response.status,'checking login status');

    if(error.response.status === 401){
        console.log('logging out artist in thunk');
       dispatch(logoutArtist());   
    }
}


export const registerArtistThunk = async( user, thunkAPI) =>{
    try{
        // console.log(user,"user");
        const{username,email,password,name}= user;
        let role = 'artist';
        const resp = await axios.post('api/v1/auth/register',{username,name, email,password,role});   
        console.log(resp.data); 
        return resp.data;
    }
    catch(error){
        console.log(error);
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
    
}


export const loginArtistThunk = async( user, thunkAPI) =>{
    try{
        console.log(user,"artist");
        const{username,email,password}= user;
        let role = 'artist';
        const resp = await axios.post('api/v1/auth/login',{username, email,password,role});    
        return resp.data;
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
    
}
export const updateEmailThunk = async(email,thunkAPI)=>{
    try{
        const resp = await axios.patch('/api/v1/update/updateEmail',{email});    
        return resp.data;
    }
    catch(error){
        
        console.log(error)

        return thunkAPI.rejectWithValue(error.response.data.message);
    }
}
export const updateNameThunk = async(name,thunkAPI)=>{
            console.log('updated Name',name) 

    try{
        const resp = await axios.patch('/api/v1/update/updateName',{name});   
        return resp.data;
    }
    catch(error){
        console.log(error)

        return thunkAPI.rejectWithValue(error.response.data.message);
    }
}


export const updateProfileImageThunk = async(image,thunkAPI)=>{
      let formdata = new FormData();
      formdata.append("image",image);

    try {
        await axios.patch('/api/v1/images/profilePicture',formdata,{} );
         const resp = await axios.patch('/api/v1/images/profilePicture',formdata,{} );
         return resp.data;
    } catch (error) {
        // console.log(error,"error");
        return thunkAPI.rejectWithValue(error.response.data.message);
        
    }
}

export const updateInfoThunk = async(user,thunkAPI)=>{
    console.log('updatin g artist info')
    const{name,biography} = user;
    let state = user.state;
    let city = user.city;
    let country = user.country;

    try{
        await axios.patch('/api/v1/update/updateArtist',{name,biography,city,country,state});

         if(state === undefined || state == null){
            state = '';
        }

        if(state){
            state = state + ", "
        }
        let comma =', ';
        console.log('state',state,country,'country',city,'city');
        
       
        if(country == null || country === undefined){
            country = '';   
        }

        if(city == null || city === undefined){
            city = '';
            comma = '';
        }

        const location = city + comma + state + country;
        console.log('im here right now');
        return {location,biography};
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
}


export const uploadGalleryPhoto = async({index,temp},thunkAPI)=>{

    // console.log(index,image);
     let formdata = new FormData();
      formdata.append("image",temp);
        // console.
    try {
       const resp =  await axios.put('api/v1/images/uploadGallery',formdata,{});
        return {index,data: resp.data};
    //  const imageURL = URL.createObjectURL(temp);
    // // console.log(typeof image);
    //  return {index,imageURL};
    } catch (error) {
        // console.log(error,"error");
        return thunkAPI.rejectWithValue(error.response.data.message);
        
    }

}


export const deleteGalleryPhoto = async(id,thunkAPI)=>{

    try {
        console.log("implement delete photo",id);
        await axios.delete('api/v1/images/deleteGallery',{
             data: { id } 
     } );
    return {index};
    } catch (error) {
        // console.log(error,"error");
        return thunkAPI.rejectWithValue(error.response.data.message);
        
    }

}


export const getGallery = async(thunkAPI)=>{
    try {
        console.log("implement get gallery thunk");
        const resp = await axios.post('api/v1/images/getGallery',{});

     return resp.data;
    // console.log(typeof image);
    } catch (error) {

       checkLoginStatus(error,thunkAPI.dispatch)
        return thunkAPI.rejectWithValue(error.response.data.message);      
    }
}

export const  logoutArtistThunk = async(thunkAPI)=>{
        // removeUserFromLocalStorage();
        try{
            console.log('logging out artist in thunk');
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




export const createAnEvent = async({name,location,capacity,price,threshold,start,end,date ,description,image,room,genres,timezone},thunkAPI)=>{
    try{        
        const resp = await axios.post('/api/v1/events/createEvent',{name,location,capacity,price,date,threshold,start,end, description,room,genres,timezone});
        console.log( resp.data.id,resp);
        if(image){
        let formdata = new FormData();
        formdata.append("image",image);
        formdata.append("eventId", resp.data.id);
        console.log( resp.data.id,resp);
        await axios.post('/api/v1/events/eventPoster',formdata,{ });
        }
        return ;
    }
    catch(error){
            // checkLoginStatus(error,thunkAPI.dispatch);
         
        console.log(error);
        return thunkAPI.rejectWithValue(error.response.data.message);
    }
}


