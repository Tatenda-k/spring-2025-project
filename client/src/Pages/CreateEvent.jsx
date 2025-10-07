import { LocationSearch} from '../Components';
import React,{useState,useRef,useEffect} from 'react';
import {ArtistNav,ConfirmEventPopup,GenreSelector,Footer} from '../Components'
import {useDispatch,useSelector} from 'react-redux';
import {setValidEvent,createEvent} from '../features/artist/artistSlice';
import {useNavigate} from "react-router-dom";
import {toast} from 'react-toastify';


export default function CreateEvent(){

        const dispatch = useDispatch();
        const navigate = useNavigate();
        const fileInputRef = useRef(null);
        const formRef = useRef(null);
        const locationRef = useRef(null);
        const[selectedImage, selectImage] = useState(null);
        const[location,setLocation] = useState();
        const[showConfirmation,setShowConfirmation] = useState(false);
        let [Event,setEvent] =useState(null);
        const[selectedGenres,setSelectedGenres] = useState([])
        const[minTime,setMinTime] = useState("");
        const[maxTime,setMaxTime] = useState('');
        const minLength= 50 ;
        const  maxLength= 400;
        const [charactersLeft, setCharactersLeft] = useState(400);
        const[lessChars,setLessChars] = useState(true);
        
        
        const {validatingEvent,validEvent}  = useSelector(state=>state.artist);
               
         useEffect(() => {
            if(validEvent){
            setShowConfirmation(false);
            navigate('/artist/myEvents');
            
            }  
        }, [validEvent])
        
        const minDate = new Date().toISOString().split("T")[0];

        const uploadClick=()=>{
            fileInputRef.current?.click();
        }
        const dismissImage = ()=>{
            selectImage(null);
            if(fileInputRef.current){
                fileInputRef.current.value = '';
            }
        }

        const cancelClick = ()=>{
            setLocation(null);
            formRef.current.reset();           
        }

        const confirmEvent= async ()=>{
            if(fileInputRef.current){
                fileInputRef.current.value = "";
            }
            console.log(Event);
            dispatch(createEvent(Event));
        }

        const makeChanges=()=>{
            setShowConfirmation(false);
        }

      
        const createAnEvent=(e)=>{
            e.preventDefault();
            if(!location){
                alert('Please select a location from the dropdown');
                if(locationRef.current){
                    console.log('current',locationRef.current);
                    locationRef.current.value ='';
                }
                return 
            }
           
            const form = e.target;
             if (form.end.value <= form.start.value) {
                    alert(`End time must be after start time `);
                    return;
                    }

            let newEvent = {};
            newEvent.capacity = form.capacity.value;
            newEvent.name = form.name.value;
            // newEvent.threshold = form.threshold.value;
            newEvent.price = form.fee.value;            
            newEvent.start = form.start.value;
            newEvent.end = form.end.value;
            newEvent.genres = selectedGenres;
            newEvent.timezone = form.timezone.value;

            newEvent.date = form.date.value;
            newEvent.description = form.description.value;
            newEvent.location = location;
            newEvent.room = form.room.value;
            newEvent.image = selectedImage;
            setEvent(newEvent);
            setShowConfirmation(true);
        }

    
    return (
        <>
    <main id="create-event-page" className="min-h[-75h] bg-gray-900 pt-20 pb-12">
    <ArtistNav/>
   { showConfirmation &&  <ConfirmEventPopup location={location} makeChanges = {makeChanges} confirmEvent={confirmEvent} event = {Event}/>}

    <div id="main-content" className="container mx-auto px-4 py-2 text-white ">
        <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Create New Event</h1>
        <form ref={formRef} id="event-form" className="space-y-8" onSubmit = {createAnEvent}>
            <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-[#a3b18a] mb-1 ">Event Name</label>
                <input maxLength="100" type="text" name = "name"  className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-neutral-400"/>
            </div>
                        <div className="grid grid-cols-2 gap-4">
                <div>
                <label className="block text-sm font-medium text-[#a3b18a] mb-1">Start</label>
                <input required name = "start" type="time"   max ={maxTime} value={minTime} onChange={(e) => {setMinTime(e.target.value);}}
                className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-neutral-400"/>
                </div>
                <div>
                    
                <label className="block text-sm font-medium text-[#a3b18a] mb-1">End</label>
                <input required name = "end" type="time"  min={minTime} value = {maxTime}  onChange={(e) => setMaxTime(e.target.value)}
                className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-neutral-400"/>
                </div>
                <div>
                   <label className="block text-sm font-medium text-[#a3b18a] mb-1">Select Time Zone:</label>
                    <select className="w-full text-white bg-gray-900 px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-neutral-400" id="timezone" name="timezone">
                    <option value="UTC-12:00">(UTC-12:00) International Date Line West</option>
                    <option value="UTC-11:00">(UTC-11:00) Coordinated Universal Time-11</option>
                    <option value="UTC-10:00">(UTC-10:00) Hawaii</option>
                    <option value="UTC-09:00">(UTC-09:00) Alaska</option>
                    <option value="UTC-08:00">(UTC-08:00) Pacific Time (US & Canada)</option>
                    <option value="UTC-07:00">(UTC-07:00) Mountain Time (US & Canada)</option>
                    <option value="UTC-06:00">(UTC-06:00) Central Time (US & Canada)</option>
                    <option value="UTC-05:00">(UTC-05:00) Eastern Time (US & Canada)</option>
                    <option value="UTC-04:00">(UTC-04:00) Atlantic Time (Canada)</option>
                    <option value="UTC-03:00">(UTC-03:00) Buenos Aires</option>
                    <option value="UTC-02:00">(UTC-02:00) Mid-Atlantic</option>
                    <option value="UTC-01:00">(UTC-01:00) Azores</option>
                    <option value="UTC+00:00">(UTC+00:00) London, Dublin, Lisbon</option>
                    <option value="UTC+01:00">(UTC+01:00) Berlin, Paris, Rome</option>
                    <option value="UTC+02:00">(UTC+02:00) Athens, Cairo, Jerusalem</option>
                    <option value="UTC+03:00">(UTC+03:00) Moscow, Nairobi</option>
                    <option value="UTC+03:30">(UTC+03:30) Tehran</option>
                    <option value="UTC+04:00">(UTC+04:00) Dubai, Baku</option>
                    <option value="UTC+05:00">(UTC+05:00) Islamabad, Karachi</option>
                    <option value="UTC+05:30">(UTC+05:30) India Standard Time</option>
                    <option value="UTC+06:00">(UTC+06:00) Dhaka</option>
                    <option value="UTC+07:00">(UTC+07:00) Bangkok, Jakarta</option>
                    <option value="UTC+08:00">(UTC+08:00) Beijing, Singapore</option>
                    <option value="UTC+09:00">(UTC+09:00) Tokyo, Seoul</option>
                    <option value="UTC+10:00">(UTC+10:00) Sydney, Guam</option>
                    <option value="UTC+11:00">(UTC+11:00) Magadan, Solomon Islands</option>
                    <option value="UTC+12:00">(UTC+12:00) Auckland, Fiji</option>
                    </select>
                </div>


               
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                <label className="block text-sm font-medium text-[#a3b18a] mb-1">Date</label>
                <input required name = "date" type="date" min={minDate} className="w-full px-4  text-white  py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-neutral-400"/>
                </div>
                <div>
                <label className="block text-sm font-medium text-[#a3b18a] mb-1">Room</label>
                <input maxLength="20" name = "room" type="text" className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-neutral-400"/>
                </div>
               
            </div>
            <GenreSelector  selectedGenres={selectedGenres} setSelectedGenres={setSelectedGenres}/>

            <div>
                <label className="block text-sm font-medium text-[#a3b18a] mb-1">Event Description</label>
                <textarea required    
                onChange={(e) => {setCharactersLeft(400 - e.target.value.length); e.target.value.length <minLength? setLessChars(true):setLessChars(false)} }
                maxLength={maxLength} minLength={minLength}
                 name = "description" rows="4" className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-neutral-400"></textarea>
                       <div className="text-sm text-neutral-600 mt-1 flex justify-between">
                            <span  className={lessChars?`text-red-500`:`text-neutral-600`} >Min: {minLength} chars</span>
                            <span>Max: {maxLength} chars</span>
                            <span >{charactersLeft} left</span>
                        </div>
            </div>

            <div>
                <LocationSearch required={true} ref={locationRef} event='true' placeholder={'Enter venue'} location={location} setLocation={setLocation} />
            </div>
            <div className="grid grid-cols-2 gap-4  onChange={onChange}">
                <div>
                <label className="block text-sm font-medium text-[#a3b18a] mb-1">Ticket Fee ($)</label>
                <input min= '0' step='0.01' required name = "fee" type="number" className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-neutral-400"/>
                </div>
                <div>
                <label className="block text-sm font-medium text-[#a3b18a] mb-1">Maximum Attendees</label>
                <input placeholder='for priced events, else any number will do' required min= '0' name = "capacity" type="number" className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-neutral-400"/>
                </div>
            </div>            
          
            </div>
                        <div>
                <label className="block text-sm font-medium text-[#a3b18a] mb-1 p-0 ">Event Poster</label>
               
                <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 max-w-2xl   text-center h-[80vh] relative">
                    { !selectedImage && <>

                
                <i onClick={uploadClick}  className="fa-solid fa-cloud-arrow-up text-4xl text-neutral-400 mb-2 hover:cursor-pointer"></i>
                <p className="text-[#a3b18a]">Click to browse</p>
                
                <input 
                accept=".png,.jpg,.jpeg"
                ref={fileInputRef}
                 onChange={(event) => {
                    console.log('clicked file input');

                    const file = event.target.files[0];
                    if (!file) return; // No file selected
                    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
                    if (!allowedTypes.includes(file.type)) {
                    alert('Only JPG,JPEG, and PNG images are allowed');
                    event.target.value = ''; // Clear the invalid file
                    return;
                    }
                    selectImage(file); // Update the state with the selected file
                    }}
                type="file" className="hidden"/> </>}
{selectedImage && <>
                  <div className="relative w-full h-full group">
    <img
      src={URL.createObjectURL(selectedImage)}
      className="object-fill w-full h-full"
    />
    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white/50 shadow-lg rounded p-2">
      <div className="flex space-x-2">
        <button
          onClick={dismissImage}
          className="hover:cursor-pointer brightness-90 bg-red hover:brightness-125 text-white px-3 py-1 rounded"
        >
          Dismiss
        </button>
      </div>
    </div>
  </div>
                </>  }

                </div>
            </div>
            <div className="flex justify-end space-x-4">
            <button onClick={cancelClick} type="button" className="px-6 py-2  hover:cursor-pointer brightness-90  bg-[#778da9] hover:brightness-125 border-neutral-300 rounded-md ">Cancel</button>
            <button type="submit" className="px-6 py-2  text-white rounded-md hover:cursor-pointer brightness-90   hover:brightness-125">Create Event</button>
            </div>
        </form>
        </div>
    </div>
    {/* <footer id="footer" className="bg-white border-t border-neutral-200 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-neutral-600">
        <p>&copy; 2025 ArtistHub. All rights reserved.</p>
        </div>
    </footer> */}
    </main>
    <Footer/>
</>
)}

