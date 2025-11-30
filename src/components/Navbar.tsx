import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <header className="bg-slate-900 border-b border-slate-800">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

                <NavLink to="/" className="text-2xl font-bold text-green-400">
                    R&M Explorer
                </NavLink>

                <nav className="flex gap-6 text-gray-300">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            (isActive ? "text-green-400" : "hover:text-white") + " transition"
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/characters"
                        className={({ isActive }) =>
                            (isActive ? "text-green-400" : "hover:text-white") + " transition"
                        }
                    >
                        Characters
                    </NavLink>

                    <NavLink
                        to="/episodes"
                        className={({ isActive }) =>
                            (isActive ? "text-green-400" : "hover:text-white") + " transition"
                        }
                    >
                        Episodes
                    </NavLink>

                    <NavLink
                        to="/locations"
                        className={({ isActive }) =>
                            (isActive ? "text-green-400" : "hover:text-white") + " transition"
                        }
                    >
                        Locations
                    </NavLink>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
