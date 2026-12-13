import "../style/home.css"
import profileImage from "../../assets/ramjiImage.png"

function Home(){
    return(
        <div>
            <div className="header-section">
                <img src={profileImage} alt="" />
                <h1>Hey, I'm RAMJI</h1>
            </div>

            <div className="self-intro">
                <p>"Full Stack Developer" building responsive frontends, scalable API's and relational Databases end to end.</p>
            </div>
                <div className="intro-chips">
                    <ul>
                        <li>Clean Code</li>
                        <li>Open to Work</li>
                        <li>Chennai, India</li>
                    </ul>
                </div>
        </div>
    )
}

export default Home