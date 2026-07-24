function MovieCard(props){


    return(
    
    <div>
        <p>Title:{props.title}</p>
        <p>Year:{props.year}</p>
        <p>Genre:{props.genre}</p>
        <p>Is Watched:{props.isWatched ? 'Watched' : 'Not Yet Watched'}</p>

    
    </div>


    )

}


export default MovieCard