import { useState } from "react";
import '../auth/design/auth.css';
import { useNavigate } from "react-router-dom";

const SignUp = () => {

    const [phoneNumber, setPhoneNumber] = useState('0916...');
    const [password, setPassword] = useState('0');

    const navigate = useNavigate();

    return(
        <div className="auth-page">
            <h2>Sign Up</h2>
            <div className="container">
                <p>Phone number:<input  type="text" value={phoneNumber} onChange={(e) => (setPhoneNumber(e.target.value))}/></p>
                <p>password:<input type="password" value={password} onChange={(e) => (setPassword(e.target.value))}/></p>
                <button className="sign-up-button">Confirm</button>
                <p onClick={() => (navigate('/LogIn'))}>Have an account? login</p>
            </div>
        </div>
    )
}

export default SignUp;