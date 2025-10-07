import React,{useState} from 'react';

export default function GenreSelector({selectedGenres,setSelectedGenres}){
    

        const [genresList,setGenresList] = useState( [
        "Rock", "Pop", "Hip Hop", "Jazz", "Classical", "Electronic", "R&B", "Country", 
         "Reggae", "Folk", "Indie", "Punk", "Funk", "Soul", "Disco", 
        "Gospel", "Latin", "K-Pop", "J-Pop", "Afrobeat", "House", "Techno", 
        "Trance", "Dubstep", "Rock","Theatre","Dance","Art"]);

        const toggleGenres = (genre)=>{
            setSelectedGenres((arr)=>
                arr.includes(genre) ? arr.filter((g)=>g!== genre): [...arr,genre]
            );
        }

        return(
        <>
        <span className=" block text-sm font-medium text-[#a3b18a] mb-1">Genres</span>
        <div className="relative border border-neutral-200 rounded-lg p-4">

          <div className="space-y-4">
        {/* Selected Genres Section */}
        <div className=" border-neutral-200 rounded-lg p-4">
            <span className="text-sm text-[#a3b18a]">Selected Genres</span>
            <div className="flex flex-wrap gap-2 mt-2">
            {selectedGenres && selectedGenres.length > 0 ? (
                selectedGenres.map((gen, index) => (
                <button 
                    key={index} 
                    type="button" 
                    className="px-3 py-1 rounded-full bg-gray-500 text-sm"
                    onClick={ 
                    () => toggleGenres(gen)}
                >
                    {gen} ✕
                </button>
                ))
            ) : (
                <p className="text-white text-sm">No genres selected.</p>
            )}
            </div>
        </div>

    {/* Available Genres Section */}
    <div className=" border-neutral-200 rounded-lg p-4">
        <span className="text-sm text-[#a3b18a]">Available Genres</span>
        <div className="flex flex-wrap gap-2 mt-2">
        {genresList
            .filter((gen) => !selectedGenres.includes(gen)) // Show only unselected genres
            .map((gen, index) => (
            <button 
                key={index} 
                type="button" 
                className="px-3 py-1 rounded-full bg-[#778da9] text-sm"
                onClick={ () => {
                     if(selectedGenres.length >3){
                        alert('pick only 4 genres');
                            return;}
                            toggleGenres(gen)}}
            >
                {gen} <i className="fa-solid fa-plus text-[#502]"></i>
                    </button>
                    ))}
                </div>
            </div>
            </div>

            </div>
      </>)
}