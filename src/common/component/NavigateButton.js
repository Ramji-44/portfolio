import "../style/NavigateButton.css"
function NavigateButton({text, icon, className=""}){


    return(
        <div className="parent-wrapper">
            <button type="button" className={`navigate-button ${className}`}>
            {text}{" "}{icon}
        </button>
        </div>
    )
}

export default NavigateButton