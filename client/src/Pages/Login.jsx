import React, { use, useEffect } from 'react';
import {useState} from 'react';
import Footer from '../Components/Footer';
import  FormRow  from '../Components/FormRow';
import Header from '../Components/Header';
import {useSelector,useDispatch} from 'react-redux';
import { registerUser,loginUser } from '../features/user/userSlice';
import { registerArtist,loginArtist } from '../features/artist/artistSlice';
import {useNavigate,Link} from "react-router-dom";

export default  function Login(){
    const {user,userLoading} = useSelector(state=>state.user);
    const {artist,artistLoading}  = useSelector(state=>state.artist);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const[login,setLogin] = useState(true);
    const[artistMode,setArtist] = useState(false);
    const [formValues,setFormValues] = useState({});
    const[loading,setLoading] = useState(false);
    const mode = artistMode ? 'artist' : 'user';

     useEffect(()=>{
         if(!artistMode){
         if(user){
            localStorage.setItem('token',user.token);
            localStorage.setItem('user',JSON.stringify(user));
            console.log('navigating to user');
             navigate('/user');
         }     
        }
     },[user,artistMode])

    useEffect(()=>{
        if(artistMode){
            if(artist){
                localStorage.setItem('token',artist.token);
                 localStorage.setItem('artist',JSON.stringify(artist));
               console.log('navigating');
                navigate('/artist');
            }
        }
    },[artist,artistMode])

    
    const onSubmit = (e)=>{
        // console.log("submitting");
        e.preventDefault(); 
        
        if(!login){
            console.log(formValues.password,"password",formValues.passwordConfirm,"confirm password");
            console.log(formValues)
            if(formValues.password !== formValues.passwordConfirm){
            alert("Passwords do not match");
            console.log(formValues.password,formValues.passwordConfirm);
            return;
            }
        }
        if(!artistMode){
            let newUser = {...formValues}
            if(login){
             dispatch(loginUser(newUser));

            }
            else{          
            // console.log("dispatching register user");
            dispatch(registerUser(newUser));
            }
        }
        else{
            let newArtist = {...formValues};
            newArtist.username = '';

            if(login){
            
              dispatch(loginArtist(newArtist));
            }
            else{
                console.log("dispatching register artist");
             dispatch(registerArtist(newArtist));


            }
        }
        
    }

    const toggleArtist = ()=>{
        setArtist(artistMode => !artistMode); 
    }
    const toggleLogin = ()=>{   
        setLogin(login => !login);
      
    }

    const handleChange = (e)=>{

        const name = e.target.name;
        const value = e.target.value;
        setFormValues({...formValues,[name]:value})
    }
    return(
        <>
            <div className = "min-h-[90vh] bg-gray-900  "> 
        <header id="header" className="border-b bg-gray-500">
            <div className="container mx-auto px-4 py-4 ">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                    <i className="fa-solid fa-music text-2xl "></i>
                    <div className="text-xl font-bold"><Link to ="/" >LocalConcert
                    </Link></div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button  onClick ={toggleArtist} className="py-2 px-3 text-sm bg-[#502] rounded hover:font-bold text-white
                         transition-colors hover:cursor-pointer">
                             {artistMode ?`Switch to User Mode` : `Switch to Artist Mode`}
                        </button>
                        {/* <button class="px-4 py-2 bg-black text-white rounded-lg hover:bg-neutral-800">Sign In</button> */}
                    </div>
                </div>
            </div>
        </header>
        <div id="auth-layout" className=" bg-black-900 flex items-center justify-center p-4 text-white">
              
            <div id="auth-container" className="bg-gray-800 rounded-lg shadow-lg w-full max-w-md p-8">
                <div id="auth-header" className="text-center mb-8">
                    <h1 className="text-2xl text-white text-bold">
                        {login ? (
                        <>
                            Sign in to your <span className="text-[#502]">{mode}</span> account
                        </>
                        ) : (
                        <>
                            Create a(n) <span className="text-[#502]">{mode}</span> account
                        </>
                        )}
                    </h1>
                </div>


            
                <form onSubmit ={onSubmit}id="signin-form" className="space-y-6">
                    <div className="space-y-2">
                       
                        {!login && !artistMode && <FormRow type = 'text' icon ='fa-user' name = 'username' login={true} handleChange = {handleChange} />}
                        {artistMode && !login && 

                         <div className="relative">
                        <FormRow icon ='fa-user' type = 'text' name = 'name'  handleChange = {handleChange} />
                        </div>
                        }
                    </div>
                    <div className="space-y-2">
                        {/* <label className="text-sm text-white-700" for="email">Email</label> */}
                        <div className="relative">
                            {/* <i className="fa-regular fa-envelope absolute left-3 top-3 text-white-500"></i> */}
                            <FormRow type = 'email' icon ='fa-envelope' name = 'email' login={true} handleChange = {handleChange} />
                            {/* <input type="email" id="email" className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-400 focus:border-neutral-400" placeholder="Enter your email"> */}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="relative">
                            <FormRow icon ='fa-lock' password='true' type = 'password' name = 'password' login={true} handleChange = {handleChange} />
                        </div>
                        {!login && <div className="relative">
                            <FormRow icon ='fa-lock' password = 'true' type = 'password' name = 'passwordConfirm' label='confirm password' login={true} handleChange = {handleChange} />
                        </div>}
                    </div>
                    {/* <div className="flex items-center justify-between">
                        <span  className="text-sm text-white-700 hover:text-white-900 cursor-pointer">Forgot password?</span>
                    </div> */}
                    <button  type="submit" className="w-full bg-[#502]   py-2 px-4 rounded-lg   hover:cursor-pointer ">
                       {login ? `Sign in` : `Sign up`}
                        {!userLoading || !artistLoading && (
                        <svg className="mr-2 size-4 animate-spin inline" viewBox="0 0 24 24">
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                        ></circle>
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        ></path>
                        </svg>
                    )}
                    </button>
                </form>
                <div className="mt-6 text-center">
                    <p className="">{!login ? `Aready have an account?`:`First time ?`} <span onClick={toggleLogin}  className="text-white-800  cursor-pointer bg-[#502] brightness-110 hover:brightness-125 p-2 rounded ">{login ?`Sign up`: `Login`}</span></p>
                </div>
            </div>
        </div>     
        </div>
        <Footer/>
        </>

)};