import './InfoForm.css'

export default function PopupComponent({visibility,message = null,onClose})
{
    if(visibility)
    return(
        <div className="overlay" onClick={onClose}>
        <div className="popup" onClick={(e) => e.stopPropagation()}>
            <h2 style={{color:message?"red":"green"}}>{message?message:"The Request Has Been Submitted Successfully"}</h2>
        </div>
        </div>
    );
    else
        return <></>;
}