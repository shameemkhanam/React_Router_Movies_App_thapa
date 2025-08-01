import { NavLink } from "react-router"

const Card = ({ curMovie }: { curMovie: any }) => {
    return (
        <div className="bg-white shadow-md rounded-xl overflow-hidden border p-5 m-5 cursor-pointer">
            <img className="w-full h-64 object-cover" src={curMovie.Poster !== 'N/A' ? curMovie.Poster : 'https://placehold.co/400x600?text=No+Image'} alt="{movie.Title}" />
            <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">{curMovie.Title}</h2>
                <p className="text-sm text-gray-600">Year: {curMovie.Year}</p>
                <p className="text-sm text-gray-600 capitalize">Type: {curMovie.Type}</p>
                <div className="mt-3 flex justify-between items-center">
                    <a
                        href={`https://www.imdb.com/title/${curMovie.imdbID}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                    >
                        View on IMDb
                    </a>
                    <NavLink to={`/movie/${curMovie.imdbID}`} className={`bg-gray-800 text-white cursor-pointer hover:bg-gray-700 rounded px-4 py-2`}>View Details</NavLink>
                </div>
            </div>
        </div>
    )
}

export default Card