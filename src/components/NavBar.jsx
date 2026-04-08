import { Link,NavLink } from "react-router-dom"
import '../css/NavBar.css'
export default function NavBar(){

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/" >
                    Movie App
                </Link>
            </div>
            <div>
                <NavLink 
                    className={({ isActive }) => 
                        isActive 
                            ? "nav-link active-link" 
                            : "nav-link"
                    }
                    to="/" >
                    Home
                </NavLink>
                <NavLink 

                className={({isActive}) => 
                    isActive
                    ?"nav-link active-link"
                    : "nav-link"
                }
                to="favorites" 
                >
                    Favorites
                </NavLink>
            </div>
        </nav>
    )
}