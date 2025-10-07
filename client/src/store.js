import { configureStore } from "@reduxjs/toolkit";
import userReducer from './features/user/userSlice';
import artistReducer from './features/artist/artistSlice'


const store = configureStore({
    reducer:{
        user:userReducer,
        artist:artistReducer,
    }
});

export default store;



