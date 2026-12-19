import "../style/home.css"
import profileImage from "../../assets/ramjiImage.png"
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome"
import {faArrowUpRightFromSquare, faArrowDown} from "@fortawesome/free-solid-svg-icons"
import NavigateButton from "../../common/component/NavigateButton"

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

                <div className="Nav-buttons">
                    <NavigateButton text="LinkedIn" className="LinkedIn" icon={<FontAwesomeIcon icon={faArrowUpRightFromSquare} />} />
                    <NavigateButton text="GitHub" className="github" icon={<FontAwesomeIcon icon={faArrowUpRightFromSquare} />} />
                    <NavigateButton text="View My Work" className="viewWork" icon={<FontAwesomeIcon icon={faArrowDown}/>} />
                </div>
        </div>
    )
}

export default Home