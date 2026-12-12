import { useState } from "react"
import "../style/navbar.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {faBars, faXmark} from "@fortawesome/free-solid-svg-icons"

function Navbar(){
    const [menuOpen, isMenuOpen] = useState(false);

    function toggleMenu(){
        isMenuOpen((prev) => !prev);
    }

    return(
        <nav className="nav-bar">
            
            <div className="name-menu-btn">
                <h2 className="my-name">RAMJI.S</h2>

            <button className="menu-btn" onClick={toggleMenu}> <FontAwesomeIcon icon={menuOpen ? faXmark : faBars}/> </button>
            </div>

            <ol className={`nav-lists ${menuOpen ? "active" : ""}`}>
                <li>About</li>
                <li>Projects</li>
                <li>Experience</li>
                <li>Education</li>
                <li>Skills</li>
                <li>Contact</li>
            </ol>
        </nav>
    )
}

export default Navbar