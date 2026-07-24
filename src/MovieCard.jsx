function MovieCard(props){


    return(
    
    <div>
        <p>{props.title}</p>
        <p>{props.year}</p>
        <p>{props.genre}</p>
        <p>{props.isWatched ? 'Watched' : 'Not Yet Watched'}</p>

    
    </div>


    )

}


export default MovieCard