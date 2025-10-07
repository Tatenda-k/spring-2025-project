import React from 'react';
import {useSelector} from 'react-redux';
import { Navigate,Outlet } from 'react-router-dom';


const ProtectedRoute = ({pathRole})=>{

    let user = useSelector((state)=>state.user);
        if ( user && pathRole == 'user'){
            return <Outlet/>;
        }    
    
    let artist = useSelector((state)=>state.artist);
    if(artist){
        if(pathRole == 'artist'){
            return <Outlet/>
        }
    }

    return <Navigate to ='/error' replace />

}
export default ProtectedRoute;
