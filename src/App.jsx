//Jeneza Garcia BSIT 3 MWF-6:00-7:00 pm

import AppHeader from './AppHeader'
import MovieCard from './MovieCard'
import LikeCounter from './LikeCounter'


function App(){

   return(
   <div>
    <AppHeader />
    <p>---------------------------</p>
    <MovieCard 
    title= "Inception" 
    year = {2010} 
    genre="Sci-Fi" 
    isWatched = "true"
    />

    <p>---------------------------</p>
      <MovieCard 
    title= "Our Last" 
    year = {2000} 
    genre="Romance" 
    isWatched = "true"
    />

    <p>---------------------------</p>
      <MovieCard 
    title= "Avengers" 
    year = {2018} 
    genre="Action" 
    isWatched = "true"
    />
 <p>---------------------------</p>
    <LikeCounter/>
   </div>




   )

}

export default App