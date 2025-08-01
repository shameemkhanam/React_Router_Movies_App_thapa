import { Outlet, useNavigation } from "react-router"
import Header from "./Header"
import Footer from "./Footer"
import Loader from "./Loader";

const AppLayout = () => {
    const navigation = useNavigation(); //for global loader
    console.log('global navigation ', navigation);

    if(navigation.state === 'loading'){
        console.log('loading...');
        
        return <Loader />
    }
    
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    )
}

export default AppLayout