
//api key : a913d993

export const getMoviesData = async() => {
    const API_URL = `http://www.omdbapi.com?apikey=${import.meta.env.VITE_API_KEY}&s=titanic`;

    try {
        const response = await fetch(API_URL);
        const data = response.json();
        return data;
    } catch (error) {
        console.error(error);
    }
}

