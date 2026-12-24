import { useNavigate } from "react-router-dom";


const ConsultantLogout = () => {
    
    const navigate = useNavigate();

    return(
        <div>
            <button >Logout</button>
            <button onClick={() => (navigate('/ConsultantLogout/EditProfile'))}>Edit Profile</button>
        </div>
    )
}

export default ConsultantLogout;