import { useLoaderData } from "react-router"

const MovieDetails = () => {
    // const params = useParams();
    // console.log('params', params);

    //   return (
    // <div>Movie Details for the movie {params.movieId}</div>
    //   )

    //-----------------

    const movieData = useLoaderData();
    console.log('movie data', movieData);


    return (
        <div className="m-5 max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10 flex flex-col md:flex-row gap-6">
            {/* <!-- Poster --> */}
            <img
                src={movieData.Poster !== 'N/A' ? movieData.Poster : 'https://placehold.co/300x450?text=No+Image'}
                alt={movieData.Title}
                className="w-full md:w-1/3 h-auto rounded-lg object-cover"
            />

            {/* <!-- Details --> */}
            <div className="flex-1 space-y-4">
                <h1 className="text-3xl font-bold text-gray-800">{movieData.Title}</h1>

                <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                    <span className="bg-gray-100 px-3 py-1 rounded">Year: {movieData.Year}</span>
                    <span className="bg-gray-100 px-3 py-1 rounded">Rated: {movieData.Rated}</span>
                    <span className="bg-gray-100 px-3 py-1 rounded">Runtime: {movieData.Runtime}</span>
                    <span className="bg-gray-100 px-3 py-1 rounded">Released: {movieData.Released}</span>
                    <span className="bg-gray-100 px-3 py-1 rounded">Genre: {movieData.Genre}</span>
                    <span className="bg-gray-100 px-3 py-1 rounded">Language: {movieData.Language}</span>
                    <span className="bg-gray-100 px-3 py-1 rounded">Country: {movieData.Country}</span>
                </div>

                <p className="text-gray-700 leading-relaxed">{movieData.Plot}</p>

                <div className="text-sm text-gray-700 space-y-1">
                    <p><strong>Director:</strong> {movieData.Director}</p>
                    <p><strong>Writer:</strong> {movieData.Writer}</p>
                    <p><strong>Actors:</strong> {movieData.Actors}</p>
                    <p><strong>Awards:</strong> {movieData.Awards}</p>
                </div>

                <div className="mt-4 flex items-center gap-4">
                    <span className="bg-yellow-400 text-black font-bold px-3 py-1 rounded">
                        IMDb: {movieData.imdbRating} / 10
                    </span>
                    <a
                        href={`https://www.imdb.com/title/${movieData.imdbID}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                    >
                        View on IMDb
                    </a>
                </div>
            </div>
        </div>

    )
}

export default MovieDetails