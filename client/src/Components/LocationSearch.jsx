import React,{useState,useRef,useEffect, forwardRef  } from "react";
import { LoadScript,Autocomplete } from "@react-google-maps/api";

const apiKey = import.meta.env.VITE_API_KEY_GOOGLE_MAPS_API_KEY;


const LocationSearch =forwardRef((props,ref)=> {

    const autoRef = useRef(null);
    const onLoad = (autocomplete) => {
        autoRef.current = autocomplete;
    }

//    const libraries = ["places"];


    const onPlaceChanged = () => {  
        console.log(autoRef.current);
        if(autoRef.current !== null){
            const place = autoRef.current.getPlace();
            let newLocation = {};
            if(place.address_components){
                newLocation = {
                    city: place.address_components.find((component) => component.types.includes("locality"))?.long_name,
                    state: place.address_components.find((component) => component.types.includes("administrative_area_level_1"))?.short_name,
                    country: place.address_components.find((component) => component.types.includes("country"))?.short_name,
                    vicinity:place.vicinity,
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng(),
                    address : place.formatted_address,
                    url: place.url,

                    
                    
                    }
                    console.log(place.adr_address,"place");
                   
                    props.setLocation(newLocation);
                }
            }
        }
    return(
        <>

            <Autocomplete onLoad = {onLoad} onPlaceChanged={onPlaceChanged}>
            <div>
            <label className={`block text-sm font-medium mb-2 ${props.event ? 'text-[#a3b18a]': ''}`}>Location</label>
            
            <input ref={ref}
            maxLength="30"
              autoComplete="off"
            required ={props.required}
            className={` w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-400 focus:outline-none`} placeholder={props.placeholder}
            ></input>
            <div className = "flex align-left">
            </div>

            </div>
            </Autocomplete>
        </>
    )



    




})



export default React.memo(LocationSearch);