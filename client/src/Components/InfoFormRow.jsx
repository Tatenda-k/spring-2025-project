import {useState} from 'react';
const FormRow = ({type, name, value,onChange, labelText,paragraph, required = true,placeholder}) =>{  

         const minLength= 0 ;
        const  maxLength= 750;
        const [charactersLeft, setCharactersLeft] = useState(400);
        const[lessChars,setLessChars] = useState(true);
    return(

        <div>
             <label htmlFor = {name} className="block text-sm font-medium mb-2">
                {labelText || name}
            </label>
        <div >
            
            { type == "biography"?<div> <textarea
            
              required = {required ? true : undefined}
                id={name}
                type={type}
                name={name}
                onChange={onChange}
                //  onChange={(e) => {setCharactersLeft(400 - e.target.value.length); e.target.value.length <minLength? setLessChars(true):setLessChars(false);onChange;}  }
                maxLength={maxLength} minLength={minLength}
                placeholder={placeholder}
                value={value}
                className = {  
                    `   w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-400 focus:outline-none`
                }/>
                {/* <div className="text-sm text-neutral-600 mt-1 flex justify-between">
                    <span  className={lessChars?`text-red-500`:`text-neutral-600`} >Min: {minLength} chars</span>
                    <span>Max: {maxLength} chars</span>
                    <span >{charactersLeft} left</span>
                </div> */}
            </div>

            :  <input 
            {...required && {required}}
                min = {0}
                id={name}
                type={type}
                name={name}
                maxLength={40} minLength={7}
                onChange={onChange}
                placeholder={placeholder}
                value={value}
             className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-400 focus:outline-none"/>}
            {/* </div> */}

        </div>
        </div>
    )
};
export default FormRow