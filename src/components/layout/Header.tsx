import { NavLink } from "react-router"

const Header = () => {
    return (
        <header className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    <div className="flex-shrink-0">
                        <a href="#" className="text-xl font-bold text-gray-800">MyLogo</a>
                    </div>

                    <nav className="flex space-x-6 items-center">
                        <NavLink to="/" className={({ isActive }) => `hover:text-blue-600 ${isActive? 'text-blue-500 underline': 'text-gray-600'}`}>
                            Home
                        </NavLink>
                        <NavLink to="/about" className={({ isActive }) => `hover:text-blue-600 ${isActive? 'text-blue-500 underline': 'text-gray-600'}`}>About</NavLink>
                        <NavLink to="/contact" className={({ isActive }) => `hover:text-blue-600 ${isActive? 'text-blue-500 underline': 'text-gray-600'}`}>Contact</NavLink>
                        <NavLink to="/movies" className={({ isActive }) => `hover:text-blue-600 ${isActive? 'text-blue-500 underline': 'text-gray-600'}`}>Movies</NavLink>

                        <NavLink to="#" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Sign In</NavLink>
                        <NavLink to="#" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Sign Up</NavLink>
                    </nav>

                </div>
            </div>
        </header>

    )
}

export default Header