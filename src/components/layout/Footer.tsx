import { NavLink } from "react-router"

const Footer = () => {
    return (
        <footer className="bg-gray-100 text-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 border-t border-gray-300">

                    <div className="text-sm font-semibold">
                        © 2025 MyReactApp
                    </div>

                    <div className="flex space-x-6 text-sm">
                        <NavLink to="#" className="hover:text-blue-600">Privacy</NavLink>
                        <NavLink to="#" className="hover:text-blue-600">Terms</NavLink>
                        <NavLink to="#" className="hover:text-blue-600">Contact</NavLink>
                    </div>

                </div>
            </div>
        </footer>

    )
}

export default Footer