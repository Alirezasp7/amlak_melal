import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ConsultantEditor = () => {

    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null)
    const apiIsEmpty = list.length === 0;


    const apiEdit = async() => {
        try {
            const response = await fetch('http://localhost:8000/api/v1/public-filings/id', {method:"GET"});

            if (!response.ok) {
                throw new Error('Failed to fetch list');
            }

            const RealEstates = await response.json();
            setList(RealEstates);
                
        } catch (err) {
            setError(err.message);

        } finally {
                setLoading(false);

        } 
    }

    return(
        <div>
            <div className="info-board">
            </div>
            <div className="edit-board">
            </div>
            <button>Edit</button>
        </div>
    )
}