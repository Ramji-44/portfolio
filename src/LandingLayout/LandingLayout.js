import "./style/style.css"
import Navbar from "./component/Navbar"
import Home from "./component/Home"
import Footer from "./component/Footer"

function LandingLayout(){

    return(
        <div className="main-container">
        <header><Navbar/></header>
        {/* <main><Home/></main>
        <footer><Footer/></footer> */}
        </div>
    )
}

export default LandingLayout