import { useState } from "react";

export default function() {

    const [isChangable, setIsChangable] = useState(false);
    const [buttonText, setButtonText] = useState('edit');
    const [name, setName] = useState('barbod');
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

        return(
            <div>
                <h3>name: <input type="text" value={name} 
                onChange={(e) => {
                    if(isChangable) {
                        setName(e.target.value);
                    }
                }}/></h3>
                <h3>number: <input type="number"/></h3>

                <h3>password: <input type="text" value={password} 
                onChange={(e) => {
                    if(isChangable) {
                        setPassword(e.target.value);
                    }
                }}/></h3>
                <button onClick={() => (editAllowence())} >{buttonText}</button>
            </div>
        )
}