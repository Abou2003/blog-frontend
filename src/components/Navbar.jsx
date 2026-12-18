import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:text-gray-900'
}`;

export default function Navbar(){
    const { user, logout} = useAuth();
    const navigate = useNavigate();

    function handleLogout(){
        logout();
        navigate('/login');
    }
    return(
        <header className="border-b border-gray-200 bg-white">
            <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                    <span className="mr-4 text-lg font-semibold text-gray-900">Blog Personnel</span>
                    <NavLink to="/" end className={linkClass}>
                        Tableau de bord
                    </NavLink>
                    <NavLink to="/articles" className={linkClass}>
                        Mes articles
                    </NavLink>
                    <NavLink to="/friends" className={linkClass}>
                        Amis
                    </NavLink>
        
                </div>
                <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">{user?.fullName}</span>
                    <button onClick={handleLogout} className="btn-secondary">
                    Déconnexion
                    </button>
                </div>
            </nav>
        </header>
    );


}