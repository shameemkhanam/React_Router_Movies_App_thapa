import type { LoaderFunctionArgs } from "react-router";

export const getMovieDetails = async ({ params }: LoaderFunctionArgs) => {
    const movieId = params.movieId;

    if (!movieId) {
        throw new Error("Movie ID not found in params");
    }

    const API_URL = `http://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}&i=${movieId}`;

    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};
