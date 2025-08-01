import { useLoaderData } from "react-router"
import Card from "../components/ui/Card";

const Movies = () => {
    const movies = useLoaderData();
    console.log('movies', movies);
    
  return (
    <>
    <h1 className="text-3xl text-center m-5 font-bold">Movies</h1>
    <ul className="grid grid-cols-4 gap-2">
        {movies.Search.map((curMovie:any) => {
        return <Card key={curMovie.imdbID} curMovie = {curMovie}/>
    })}
    </ul>
    </>
  )
}

export default Movies