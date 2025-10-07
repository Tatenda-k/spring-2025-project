import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import { registerUserThunk,loginUserThunk,updateUserImageThunk,logoutUserThunk,updateUserInfoThunk,updateUserNameThunk,updateUserEmailThunk } from './userThunk';
import {toast} from 'react-toastify';
import {
    addUserToLocalStorage,
    getUserFromLocalStorage,
    removeUserFromLocalStorage,
  } from '../../utils/localStorage';


const initialState = {
    lroadingUser:false,
    loggedOut:false,
    user:getUserFromLocalStorage(),
    token:'',
    error:null,
    main :false,
    inSession:true,
    userLoading:false,
    userUpdated:false,
}

export const registerUser = createAsyncThunk(
    'user/registerUser',
    async(user,thunkAPI) => {

        return registerUserThunk(user,thunkAPI);

    }

)
export const loginUser = createAsyncThunk(
    'user/loginUser',
    async(user,thunkAPI) => {

        return loginUserThunk(user,thunkAPI);

    }

)

export const updateUserImage = createAsyncThunk(
    'user/updateUserImage',
    async(image,thunkAPI) =>{
        return  updateUserImageThunk(image,thunkAPI);
    }
)


export const updateUser = createAsyncThunk(
    'user/updateUser',
    async(user,thunkAPI) =>{
        console.log('updating user in slice',user);
        return  updateUserInfoThunk(user,thunkAPI);
    }
)

export const logoutUser = createAsyncThunk(
    'user/logoutUser',
    async(thunkAPI) =>{
        return  logoutUserThunk(thunkAPI);
    }
)

export const updateUserName = createAsyncThunk(
    'user/updateUserName',
    async(user,thunkAPI) =>{
        return  updateUserNameThunk(user,thunkAPI);
    }
)

export const updateUserEmail = createAsyncThunk(
    'user/updateUserEmail',
    async(user,thunkAPI) =>{
        return  updateUserEmailThunk(user,thunkAPI);
    }
)



const userSlice = createSlice({
    name:'user',
    initialState,
    reducers:{
        setLoggedOut:(state)=>{
            state.loggedOut = false;
        },
          resetUpdatedUser:(state)=>{
          state.userUpdated = false;
        }

        //add reducers here
    },
    extraReducers(builder){
        builder.addCase(registerUser.pending,(state,action)=>{
            state.isLoading = true;
            state.userLoading = true;
        })
       .addCase(registerUser.fulfilled,(state, {payload})=>{
        const {user} = payload;
        toast.success("logging you in");
        state.isLoading = false;
        console.log(user,"user");
        if(user){
            state.user = user;
            state.main = true;
        }
        state.userLoading = false;
       })
       .addCase(registerUser.rejected,(state,action)=>{
        state.isLoading = false;
        // console.log(action.payload);
        toast.error(action.payload);
        state.userLoading = false;
       })
       .addCase(loginUser.pending,(state,action)=>{
            state.isLoading = true;
            state.userLoading = true;
        })
       .addCase(loginUser.fulfilled,(state, {payload})=>{
        const {user} = payload;
        console.log('success');
        toast.success("logging you in");
        state.isLoading = false;
        if(user){
            state.user = user;
            state.main = true;
        }
        state.userLoading = false;
       })
       .addCase(loginUser.rejected,(state,action)=>{
        state.isLoading = false;
        console.log("rejected");
        toast.error(action.payload);
        state.userLoading = false;
       })
       .addCase(updateUserImage.pending,(state,action)=>{
        state.userLoading = true;
                state.isLoading = true;
               })
        .addCase(updateUserImage.fulfilled,(state, {payload})=>{
        const{url} = payload;
        state.userLoading = false;
        // console.log(typeof imageURL);
        state.user.image = url;
        toast.success("image updated");
        addUserToLocalStorage(state.user);            
        })
        .addCase(updateUserImage.rejected,(state,action)=>{
        state.isLoading = false;
        state.userLoading = false;
        // console.log(action);
        toast.error(action.payload);
        })
        .addCase(updateUser.pending,(state,action)=>{
            //  state.isLoading = true;
            state.userLoading = true;
               })
        .addCase(updateUser.fulfilled,(state,{payload})=>{        
          toast.success(" user updated");
          const{city,State,country} = payload;
          if(State){
          state.user.location =city +", " + State +", " +  country;
          }
          else{
            state.user.location =city +", " + State +", " +  country;
          }
          console.log('here in fulfilled');
          state.userLoading = false;
          addUserToLocalStorage(state.user);
        })
        .addCase(updateUser.rejected,(state,action)=>{
        // state.isLoading = false;
        // console.log(action);
        state.userLoading = false;
        toast.error('couldnt update, try again');
        })
        .addCase(logoutUser.pending,(state,action)=>{
            state.isLoading = true;
        })
       .addCase(logoutUser.fulfilled,(state,action)=>{      
        console.log('success');
        removeUserFromLocalStorage();
        toast.success("logged out");
        state.inSession = false;
        state.isLoading = false;
        state.loggedOut = true;
        state.user = null;
        
        console.log('insession is false now');
       })
       .addCase(logoutUser.rejected,(state,action)=>{
        state.isLoading = false;
        console.log("rejected");
        toast.error(action.payload);
       })
       .addCase(updateUserName.pending,(state,action)=>{
                state.isLoading = true;
                state.userLoading = true;
            })
        .addCase(updateUserName.fulfilled,(state,action)=>{      
        toast.success("name updated");
        console.log(action.payload)
        state.user.username = action.payload.username;
        addUserToLocalStorage(state.user);
        state.isLoading = false;
        state.userLoading = false;
        state.userUpdated = true;
        })
        .addCase(updateUserName.rejected,(state,action)=>{
        state.isLoading = false;
        console.log("rejected");
        toast.error(action.payload);
        state.userLoading = false;
        })
        .addCase(updateUserEmail.pending,(state,action)=>{
                state.isLoading = true;
                state.userLoading = true;
            })
        .addCase(updateUserEmail.fulfilled,(state,action)=>{      
        toast.success("emails updated");
        console.log(action.payload)
        state.user.email = action.payload.email;
        addUserToLocalStorage(state.user);
        state.isLoading = false;
        state.userLoading = false;
        state.userUpdated = true;
        })
        .addCase(updateUserEmail.rejected,(state,action)=>{
        state.isLoading = false;
        console.log("rejected");
        toast.error(action.payload);
        state.userLoading = false;
        })
    }
})

export const{setLoggedOut,resetUpdatedUser} = userSlice.actions;


export default userSlice.reducer;