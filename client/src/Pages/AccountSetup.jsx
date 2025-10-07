//artist
//name
//bio
//genres
//location
//payment info ? 
//email
//password
//profile pic
//images
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import FormRow from "../Components/FormRow";
import LocationSearch from "../Components/LocationSearch";
import {useState,useContext} from 'react';
import { Navigate } from "react-router-dom";

export default function CreateAccount() {
    const{token,loading} = useContext(AuthContext);
    if(loading){
        return null;
    }

    if(!token){
        return <Navigate to ='/signIn' replace />;
    }
     const [location, setLocation] = useState({
        city: "",
        state: "",
        country: "",
        lat: "",
        lng: ""
    });
    const [user,setUser] = useState([]);

    const handleChange = (e)=>{

        const name = e.target.name;
        const value = e.target.value;
        

    }

    const onSubmit=(e)=>{
        e.preventDefault();
    }

    return (<>
    
    <div id="main" className="min-h-screen bg-white">
    <Header showLogin={true} showSignup={false}/>
    <main id="create-profile" className="container mx-auto px-4 py-12 max-w-3xl pt-20">
        <div className="space-y-8">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold">Create Your Artist Profile</h1>
                <p className="text-neutral-600">Complete your profile to start connecting with local communities</p>
            </div>
            <form className="space-y-6">
                <div id="profile-image" className="flex flex-col items-center space-y-4">
                    <div className="w-32 h-32 rounded-full bg-neutral-100 flex items-center justify-center">
                        <i className="fa-solid fa-camera text-2xl text-neutral-400"></i>
                    </div>
                    <button type="button" className="text-sm px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50">
                        Upload Profile Photo
                    </button>
                </div>
                <div id="basic-info" className="space-y-4">
                    <FormRow 
                    handleChange={handleChange}
                     name ='name' type ='text' value = {user.name}
                    placeholder="Enter your artist or band name"
                    />
                     <FormRow 
                    handleChange={handleChange}
                     name ='email' type ='text' value = {user.email}
                    placeholder="Enter your email"
                    />
                     <FormRow 
                    handleChange={handleChange}
                     name ='username' type ='text' value = {user.userame}
                    placeholder="Enter your username"
                    />
                     <FormRow 
                    handleChange={handleChange}
                     name ='password' type ='text' value = {user.password}
                     isArtist = {true}
                    
                    />
                     <FormRow 
                    handleChange={handleChange}
                     name ='confirmPassword' type ='text' value = {user.confirmPassword}
                    placeholder="Confirm your password"
                    />
                    
                   <LocationSearch location = {location} setLocation = {setLocation} />
                    <FormRow 
                    handleChange={handleChange}
                     name ='bio' type ='text' value = {user.bio}
                     paragraph = "h-32"
                    placeholder="Tell us about yourself"
                    />
                    <FormRow 
                    handleChange={handleChange}
                     name ='genres' type ='text' value = {user.genres}
                    placeholder="Enter your genres"
                    />
                </div>
                <div id="stripe-connect" className="bg-neutral-50 p-6 rounded-lg space-y-4">
                    <div className="flex items-center gap-3">
                        <i className="fa-brands fa-stripe text-2xl"></i>
                        <h3 className="font-medium">Connect Payment Account</h3>
                    </div>
                    <p className="text-sm text-neutral-600">Connect your Stripe account to receive payments for your performances</p>
                    <button type="button" className="bg-neutral-900 text-white px-6 py-3 rounded-lg hover:bg-neutral-800 flex items-center gap-2">
                        <i className="fa-solid fa-link"></i>
                        Connect with Stripe
                    </button>
                </div>
                <div id="submit-section" className="pt-6 border-t border-neutral-200">
                    <button type="submit" className="w-full bg-neutral-900 text-white px-6 py-3 rounded-lg hover:bg-neutral-800">
                        Create Profile
                    </button>
                    //disable button in loading state
                </div>
            </form>
        </div>
    </main>
    <Footer/>
</div>
    
    
    </>)

}