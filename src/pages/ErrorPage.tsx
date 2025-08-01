import { useNavigate, useRouteError } from "react-router"


const ErrorPage = () => {
    const error: any = useRouteError();
    console.log(error);
    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate(-1); //go to last route 
        // navigate('/');
    }

    return (
        <div className="p-5 flex flex-col items-center">
            <h1 className="text-4xl">{error.status}</h1>
            <h2>{error.data}</h2>
            {/* <button onClick={() => navigate(-1)}>
                Go Back
            </button> */}
            <h3 onClick={handleGoBack} className="p-2 bg-blue-600 hover:bg-blue-400 w-20 mt-3 rounded text-white cursor-pointer">Go Back</h3>
        </div>
    )
}

export default ErrorPage