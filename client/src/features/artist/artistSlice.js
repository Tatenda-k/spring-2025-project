import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import { registerArtistThunk,loginArtistThunk,logoutArtistThunk,updateProfileImageThunk,updateInfoThunk,uploadGalleryPhoto,deleteGalleryPhoto,getGallery
    ,createAnEvent,updateEmailThunk,updateNameThunk } from './artistThunk';
import {toast} from 'react-toastify';
import {
    addUserToLocalStorage,
    getUserFromLocalStorage,
    removeUserFromLocalStorage,
  } from '../../utils/localStorageArtist';



const initialState = {
    isLoading:false,
    artist: getUserFromLocalStorage(),
    events:[],
    main: false,
    gallery:new Array(6).fill(null),
    galleryIds:new Array(6).fill(null),
    imagesLoading: false,
    validatingEvent:false,
    validEvent: false,
    loggedOut:false,
    inSession:true,
    artistLoading: false,
    artistUpdated:false,
    // image: null,
    // notifications:[],
    error:null,
    
}

export const updateInfo = createAsyncThunk(
    'artist/updateInfo',
    async(user,thunkAPI)=>{
        return updateInfoThunk(user,thunkAPI);
    }
)

export const registerArtist = createAsyncThunk(
    'artist/registerArtist',
    async(user,thunkAPI) => {

        return registerArtistThunk(user,thunkAPI);
    }
)

export const loginArtist = createAsyncThunk(
    'artist/loginArtist',
    async(user,thunkAPI) => {

        return loginArtistThunk(user,thunkAPI);
    }
)

export const updateProfileImage = createAsyncThunk(
    'artist/updateProfileImage',
    async(image,thunkAPI) =>{
        return  updateProfileImageThunk(image,thunkAPI);
    }
)

export const updateGallery = createAsyncThunk(
    'artist/updateGallery',
    async(info,thunkAPI)=>{
        return uploadGalleryPhoto(info, thunkAPI);
    }
)

export const deleteGallery = createAsyncThunk(
    'artist/deleteGallery',
    async(index,thunkAPI)=>{
        const state = thunkAPI.getState();
        const id = state.artist.galleryIds[index];
        console.log(id,"id");
        return deleteGalleryPhoto(id, thunkAPI);
    }
)

export const  getGalleryImages = createAsyncThunk(
    'artist/getGalleryImages',
    async(_,thunkAPI)=>{
        return getGallery(thunkAPI);
    }
)

export const createEvent = createAsyncThunk(
    'artist/createEvent',
    async(event,thunkAPI)=>{
        return createAnEvent(event,thunkAPI);

    }
)

export const logoutArtist = createAsyncThunk(
    'artist/logoutArtist',
    async(_,thunkAPI) =>{
        return  logoutArtistThunk(thunkAPI);
    }
)
export const updateEmail = createAsyncThunk(
    'artist/updateEmail',
    async(email,thunkAPI) =>{
        return  updateEmailThunk(email,thunkAPI);
    }
)
export const updateName = createAsyncThunk(
    'artist/updateName',
    async(name,thunkAPI) =>{
        return  updateNameThunk(name,thunkAPI);
    }
)

const artistSlice = createSlice({
    name:'artist',
    initialState,
    reducers:{
        
        setValidEvent:(state)=>{
            state.validEvent = false;
        },
        setLoggedOut:(state)=>{
            state.loggedOut = false;
        },
        resetUpdatedArtist:(state)=>{
            state.artistUpdated = false;
        },        
    },
    extraReducers(builder){
        builder.addCase(registerArtist.pending,(state,action)=>{
            state.isLoading = true;
            state.artistLoading = true;
        })
       .addCase(registerArtist.fulfilled,(state, {payload})=>{
        const {user} = payload;
        toast.success("logging you in");
        state.isLoading = false;
        state.artistLoading = false;
        if(user){
            state.artist = user;
            state.main = true;
        }
        console.log(state.artist);
       })
       .addCase(registerArtist.rejected,(state,action)=>{
        state.isLoading = false;
        console.log(action.payload,"failed to register");
        state.artistLoading = false;
        toast.error(action.payload);
       })
       .addCase(loginArtist.pending,(state,action)=>{
                state.isLoading = true;        
        })
        .addCase(loginArtist.fulfilled,(state, {payload})=>{
        const {user} = payload;
        toast.success("logging you in",user);
        state.isLoading = false;
        state.artistLoading = false;
        if(user){
            if(! user.city || user.city =='undefined'){user.city = "";}
            if(! user.state || user.state == 'undefined'){user.state = "";}
            user.location = user.city + "," +  user.state;
            if(user.location === ","){
                user.location = null;
            }
            if(user.country){
                user.location = user.location + "," + user.country;
            }
            state.artist = user;
            state.main = true;
            state.artist.image = user.image;
        }
        })
        .addCase(loginArtist.rejected,(state,action)=>{
                state.artistLoading = false;
        state.isLoading = false;
        // console.log(action.payload);
        toast.error(action.payload);
        })
        .addCase(updateProfileImage.pending,(state,action)=>{
            state.isLoading = true;
            state.artistLoading = true;
        })
        .addCase(updateProfileImage.fulfilled,(state, {payload})=>{
        const{url} = payload;
        state.artist.image = url;
        state.artistLoading = false;
        state.isLoading = false;

        addUserToLocalStorage(state.artist);
        console.log('image updated',state.artist.image);
        toast.success("image updated");
        })
        .addCase(updateProfileImage.rejected,(state,action)=>{
            state.artistLoading = false;
        state.isLoading = false;
        // console.log(action);
        toast.error(action.payload);
        })
        .addCase(updateInfo.pending,(state,action)=>{
         state.isLoading = true;
         state.artistLoading = true;
        })
        .addCase(updateInfo.fulfilled,(state, {payload})=>{
        const {location} = payload;
        console.log('location',location);
        if(location === null || location == 'undefinedundefined'){
            state.artist.location = null;
        }
         state.artist.location = location;
         state.artist.biography = payload.biography;
        addUserToLocalStorage(state.artist);
        state.artistLoading = false;
        toast.success("info updated");
        console.log('updated info');
         state.isLoading = false;
         state.artistLoading = false;
         state.artistUpdated = true;
        })
        .addCase(updateInfo.rejected,(state,action)=>{
        state.isLoading = false;
        state.artistLoading = false;
        
        toast.error("failed to update info");
        console.log('error received');
        })
       .addCase(updateGallery.pending,(state,action)=>{
                //    state.isLoading = true;
        })
        .addCase(updateGallery.fulfilled,(state, {payload})=>{
        // const {imageLink,index} = payload;
        toast.success("image updated");
        const{index,data} = payload;
        console.log(data.url,data.id,index);
         state.galleryIds[index] = data.id;
         
        //  state.gallery[index] = data.url;    
        state.gallery = state.gallery.map((img, i) => i === index ? data.url : img);
 
        })
        .addCase(updateGallery.rejected,(state,action)=>{
        state.isLoading = false;
        // console.log(action.payload);
    
        toast.error(action.payload);
        })
       .addCase(deleteGallery.pending,(state,action)=>{
                state.isLoading = true;                
        })
        .addCase(deleteGallery.fulfilled,(state, {payload})=>{
        toast.success("deleted");
        const{index} = payload;
        state.gallery[index] = null;
        state.isLoading = false;
        })
        .addCase(deleteGallery.rejected,(state,action)=>{
        state.isLoading = false;
        // console.log(action.payload);
        toast.error(action.payload);
        })
        .addCase(getGalleryImages.pending,(state,action)=>{
                   state.imagesLoading = true;  
                   console.log('starting')              
        })
        .addCase(getGalleryImages.fulfilled,(state, {payload})=>{
        const{gallery} = payload;
        let index = 0;
        if(gallery){
        for (let image of gallery) {
            // console.log('adding image',image.id,image.imageLink);
            state.galleryIds[index] = image.id;
            state.gallery[index] = image.imageLink;
            index += 1;
        }
            }
        state.imagesLoading = false
        console.log(state.gallery);
        })
        .addCase(getGalleryImages.rejected,(state,action)=>{
        console.log(action);
        toast.error(action.payload);
        if(action.payload.status == 401){
            state.loggedOut = true;
        }
        state.imagesLoading = false;
        })
        .addCase(createEvent.pending,(state,action)=>{
            state.validatingEvent = true;  
            state.isLoading = true;              
        })
        .addCase(createEvent.fulfilled,(state, {payload})=>{
            console.log('created');
        toast.success("event created");
            state.validatingEvent = false;   
            state.validEvent = true;    
            state.isLoading = false;          
        })
        .addCase(createEvent.rejected,(state,action)=>{
            state.validatingEvent = false; 
            console.log(action);     
            state.isLoading = false;           
        toast.error(action.payload || action.error.message);
        })
        .addCase(logoutArtist.pending,(state,action)=>{
            console.log('logging out');
            state.isLoading = true;
        })
        .addCase(logoutArtist.fulfilled,(state,action)=>{      
        console.log('success');
        removeUserFromLocalStorage();
        toast.success("logged out");
        state.isLoading = false;
        state.loggedOut = true;
        state.artist = null;
        state.gallery = new Array(6).fill(null);
        state.galleryIds = new Array(6).fill(null);
        state.inSession = false;
        })
        .addCase(logoutArtist.rejected,(state,action)=>{
        state.isLoading = false;
        console.log("rejected");
        toast.error(action.payload);
        })
        .addCase(updateEmail.pending,(state,action)=>{
            state.isLoading = true;
            state.artistLoading = true;
            state.artistUpdated = true;
        })
        .addCase(updateEmail.fulfilled,(state,action)=>{      
        toast.success("email updated");
        console.log(action.payload)
        state.artist.email = action.payload.email;
        addUserToLocalStorage(state.artist);
        state.isLoading = false;
        state.artistLoading = false;
        state.artistUpdated = true;

        })
        .addCase(updateEmail.rejected,(state,action)=>{
        state.isLoading = false;
        console.log("rejected");
        toast.error(action.payload);
        state.artistLoading = false;
        
        })
        .addCase(updateName.pending,(state,action)=>{
            state.isLoading = true;
            state.artistLoading = true;
        })
        .addCase(updateName.fulfilled,(state,action)=>{      
        toast.success("name updated");
        console.log(action.payload)
        state.artist.name = action.payload.name;
        addUserToLocalStorage(state.artist);
        state.isLoading = false;
        state.artistLoading = false;
        state.artistUpdated = true;
        })
        .addCase(updateName.rejected,(state,action)=>{
        state.isLoading = false;
        console.log("rejected");
        toast.error(action.payload);
        state.artistLoading = false;
        })


    }
})

export const{setValidEvent,setLoggedOut,resetUpdatedArtist} = artistSlice.actions;

export default artistSlice.reducer;