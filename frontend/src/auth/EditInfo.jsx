import { useState } from "react";

export default function() {

    const [isChangable, setIsChangable] = useState(false);
    const [buttonText, setButtonText] = useState('edit');
    const [name, setName] = useState('barbod');
    const [number, setNumber] = useState("09");
    const [password, setPassword] = useState('pass');

    const editAllowence = () => {
        if(!isChangable) {
            setIsChangable(true);
            setButtonText('done');
        }
        if(isChangable) {
            setIsChangable(false);
            setButtonText('edit')
        }
    }
    // debug cosole
    console.log(typeof number)
    console.log("changable:", isChangable);
    console.log("name:", name);

        return(
            <div>
                <h3>name: <input type="text" value={name} 
                onChange={(e) => {
                    if(isChangable) {
                        setName(e.target.value);
                    }
                }}/></h3>
                <h3>number: <input type="number" value={number}
                onChange={(e) => {
                    if(isChangable) {
                        setNumber(e.target.value.toString());
                    }
                }}
                
                /></h3>

                <h3>password: <input type="text" value={password} 
                onChange={(e) => {
                    if(isChangable) {
                        setPassword(e.target.value);
                    }
                }}/></h3>
                <button onClick={() => (editAllowence())} >{buttonText}</button>
                <button>Logout</button>
            </div>
        )
}