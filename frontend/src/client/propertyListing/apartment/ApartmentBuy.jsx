import GoBackButton from "../../../components/GoBackButton.jsx";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../design/PropertyListing.css";
import Message from "../../../components/Message.jsx";

const ApartmentBuy = () => {
    // vars for api
    const [district, setDistrict] = useState(null);
    const [minPrice, setMinPrice] = useState(null);
    const [maxPrice, setMaxPrice] = useState(null);
    const [minArea, setMinArea] = useState(null);
    const [maxArea, setMaxArea] = useState(null);
    const [bedroomNumber, setBedroomNumber] = useState(null);
    const [yearBuilt, setYearBuilt] = useState(null);
    const [description, setDescription] = useState("");
    const [hasElevator, setHasElevator] = useState(false);
    const [hasBalcony, setHasBalcony] = useState(false);
    const [hasParking, setHasParking] = useState(false);
    const [hasStorage, setHasStorage] = useState(false);

    //navigation
    const Navigate = useNavigate();

    //send data function vars
    const [message, setMessage] = useState("Sending...");
    const [messageDisplay, setMessageDisplay] = useState("none");
    const [added, setAdded] = useState(false);
    const [error, setError] = useState(null);
    const [isSending, setIsSending] = useState(false);
    const [timerTrigger, setTimerTrigger] = useState(0);

    const sendData = async () => {
        if (isSending) {
            return;
        }

        try {
            //message handling
            setIsSending(true);
            setMessageDisplay('block');
            setMessage('Sending...')

            const response = await fetch("http://localhost:8000/new-endpoint/test", {
                method: "POST",
                headers: {
                    "X-CSRFToken": token,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    // district: district,
                    min_price: minPrice,
                    max_price: maxPrice,
                    min_area: minArea,
                    max_area: maxArea,
                    bedrooms: bedroomNumber,
                    year_built: yearBuilt,
                    has_elevator: hasElevator,
                    has_storage: hasStorage,
                    has_balcony: hasBalcony,
                    has_parking: hasParking,
                    description: description
                }),
            });

            //error handling
            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            // success
            setAdded(true);
            setMessage("Added.");
            setError(false);
            console.log("api response status:", response.status);

        } catch (err) {
            const errMessage = err instanceof Error ? err.message : "An unknown error occurred";
            setError(true);
            setMessage(`Error: ${errMessage}`);
            setIsSending(false);
            console.log('catch error,  ', 'error status:', error);
            console.log('messag:', message);

        } finally {
            setIsSending(false);
            setTimerTrigger(prev => prev + 1);        
        }
    };

    useEffect(() => {
        if (timerTrigger) {
            const messageDisplayTimer = setTimeout(() => {
                setMessageDisplay('none');
            }, 2000);

            let navigationTimer;

            if (added) {
                navigationTimer = setTimeout(() => {
                    Navigate(-1);
                }, 5000);
            }

            return () => {
                clearTimeout(messageDisplayTimer);
                clearTimeout(navigationTimer);
            };
        }
    }, [timerTrigger, added]);

    // const additionInputCheck = () => {
    // }

    return (
        <>
            <Message message={message} visibility={messageDisplay} />
            <GoBackButton />
            <div className="addition-page">
                <p><label htmlFor="district">District:</label> <input id="district" name="district" type="number" step={1} value={district ?? ""} onChange={(e) => setDistrict(Number(e.target.value))} /></p>
                <p><label htmlFor="description">Description:</label> <textarea id="description" name="description" value={description} onChange={(e) => setDescription(e.target.value)} /></p>
                <p><label htmlFor="min_price">Minimum price:</label> <input id="min_price" name="min_price" type="number" min={0} step={1} value={minPrice ?? ""} onChange={(e) => setMinPrice(Number(e.target.value))} /> billion</p>
                <p><label htmlFor="max_price">Maximum price:</label> <input id="max_price" name="max_price" type="number" min={0} step={1} value={maxPrice ?? ""} onChange={(e) => setMaxPrice(Number(e.target.value))} /> billion</p>
                <p><label htmlFor="min_area">Minimum area:</label> <input id="min_area" name="min_area" type="number" min={0} step={1} value={minArea ?? ""} onChange={(e) => setMinArea(Number(e.target.value))} /> meter</p>
                <p><label htmlFor="max_area">Maximum area:</label> <input id="max_area" name="max_area" type="number" min={0} step={1} value={maxArea ?? ""} onChange={(e) => setMaxArea(Number(e.target.value))} /> meter</p>
                <p><label htmlFor="bedrooms">Bedrooms:</label> 
                    <select value={bedroomNumber} onChange={(e) => setBedroomNumber(Number(e.target.value))}>
                        <option value="">Select an option</option>
                        <option value="0">no room</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5+</option>
                    </select>
                </p>
                <p><label htmlFor="year_built">Year built:</label> <input id="year_built" name="year_built" type="number" step={1} value={yearBuilt ?? ""} onChange={(e) => setYearBuilt(Number(e.target.value))} /></p>
                <p><label htmlFor="has_parking">Parking?</label> <input id="has_parking" name="has_parking" type="checkbox" checked={hasParking} onChange={(e) => setHasParking(e.target.checked)} /></p>
                <p><label htmlFor="has_elevator">Elevator?</label> <input id="has_elevator" name="has_elevator" type="checkbox" checked={hasElevator} onChange={(e) => setHasElevator(e.target.checked)} /></p>
                <p><label htmlFor="has_balcony">Balcony?</label> <input id="has_balcony" name="has_balcony" type="checkbox" checked={hasBalcony} onChange={(e) => setHasBalcony(e.target.checked)} /></p>
                <p><label htmlFor="has_storage">Storage?</label> <input id="has_storage" name="has_storage" type="checkbox" checked={hasStorage} onChange={(e) => setHasStorage(e.target.checked)} /></p>
                <input value={"Add?"} onClick={() => (sendData())} type="button" />
            </div>
        </>
    );
};

export default ApartmentBuy;
