
import GoBackButton from "../../../components/GoBackButton.jsx";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../design/PropertyListing.css";
import Message from "../../../components/Message.jsx";

const ApartmentSell = () => {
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
    const [picture1, setPicture1] = useState(null);
    const [picture2, setPicture2] = useState(null);
    const [picture3, setPicture3] = useState(null);
    const [picture4, setPicture4] = useState(null);
    const [picture5, setPicture5] = useState(null);

    //navigation
    const Navigate = useNavigate();

    //send data function vars
    const [message, setMessage] = useState("Sending...");
    const [display, setDisplay] = useState("none");
    const [added, setAdded] = useState(false);
    const [error, setError] = useState(null);
    const [isSending, setIsSending] = useState(false);

    const sendData = async () => {
        if (isSending || added) {
            return;
        }

        setIsSending(true);
        setDisplay("block");
        setMessage("Sending...");
        setError(null);

        try {
            const response = await fetch("http://127.0.0.1:8000/requests/sell-apartment/", {
                method: "POST",
                headers: {
                    "X-CSRFToken": token,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    district: district,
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

            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            setMessage("Added.");
            setAdded(true);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
            setError(errorMessage);
            setMessage(`Error: ${error}`);
        } finally {
            setIsSending(false);
        }
    };

    const AdditionButton = () => {
        sendData();
    };

    useEffect(() => {
        if (!isSending) {
            const timer = setTimeout(() => {
                setDisplay('none');
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [isSending]);

    useEffect(() => {
        if (!added) {
            return;
        }

        const timeoutId = setTimeout(() => {
            Navigate(-1);
        }, 4000);

        return () => clearTimeout(timeoutId);
    }, [added, Navigate]);

    console.log(bedroomNumber);

    return (
        <>
            <Message message={message} visibility={display} />
            <GoBackButton />
            <div className="addition-page">

                <p><label htmlFor="district">District:</label> <input id="district" name="district" type="number" step={1} value={district ?? ""} onChange={(e) => setDistrict(Number(e.target.value))} /></p>

                <p><label htmlFor="description">Description:</label> <textarea id="description" name="description" value={description} onChange={(e) => setDescription(e.target.value)} /></p>

                {/* image input */}
                <p><label htmlFor="picture_1">Picture 1:</label> <input id="picture_1" name="picture_1" type="file" accept="image/*" onChange={(e) => setPicture1(e.target.files?.[0] ?? null)} /></p>
                <p><label htmlFor="picture_2">Picture 2:</label> <input id="picture_2" name="picture_2" type="file" accept="image/*" onChange={(e) => setPicture2(e.target.files?.[0] ?? null)} /></p>
                <p><label htmlFor="picture_3">Picture 3:</label> <input id="picture_3" name="picture_3" type="file" accept="image/*" onChange={(e) => setPicture3(e.target.files?.[0] ?? null)} /></p>
                <p><label htmlFor="picture_4">Picture 4:</label> <input id="picture_4" name="picture_4" type="file" accept="image/*" onChange={(e) => setPicture4(e.target.files?.[0] ?? null)} /></p>
                <p><label htmlFor="picture_5">Picture 5:</label> <input id="picture_5" name="picture_5" type="file" accept="image/*" onChange={(e) => setPicture5(e.target.files?.[0] ?? null)} /></p>
                {/* // */}

                <p><label htmlFor="min_price">Minimum price:</label> <input id="min_price" name="min_price" type="number" min={0} step={0.1} value={minPrice ?? ""} onChange={(e) => setMinPrice(Number(e.target.value))} /> billion</p>

                <p><label htmlFor="max_price">Maximum price:</label> <input id="max_price" name="max_price" type="number" min={0} step={0.1} value={maxPrice ?? ""} onChange={(e) => setMaxPrice(Number(e.target.value))} /> billion</p>

                <p><label htmlFor="min_area">Minimum area:</label> <input id="min_area" name="min_area" type="number" min={0} step={0.1} value={minArea ?? ""} onChange={(e) => setMinArea(Number(e.target.value))} /> meter</p>

                <p><label htmlFor="max_area">Maximum area:</label> <input id="max_area" name="max_area" type="number" min={0} step={0.1} value={maxArea ?? ""} onChange={(e) => setMaxArea(Number(e.target.value))} /> meter</p>

                <p><label htmlFor="bedrooms">Bedrooms:</label> <input
                    id="bedrooms" name="bedrooms"
                    max={15} min={0} step={1}
                    type="number"
                    value={bedroomNumber ?? ""}
                    onChange={(e) => (setBedroomNumber(Number(e.target.value)))} />
                </p>

                <p><label htmlFor="year_built">Year built:</label> <input id="year_built" name="year_built" type="number" step={1} value={yearBuilt ?? ""} onChange={(e) => setYearBuilt(Number(e.target.value))} /></p>

                <p><label htmlFor="has_parking">Parking?</label> <input id="has_parking" name="has_parking" type="checkbox" checked={hasParking} onChange={(e) => setHasParking(e.target.checked)} /></p>

                <p><label htmlFor="has_elevator">Elevator?</label> <input id="has_elevator" name="has_elevator" type="checkbox" checked={hasElevator} onChange={(e) => setHasElevator(e.target.checked)} /></p>

                <p><label htmlFor="has_balcony">Balcony?</label> <input id="has_balcony" name="has_balcony" type="checkbox" checked={hasBalcony} onChange={(e) => setHasBalcony(e.target.checked)} /></p>

                <p><label htmlFor="has_storage">Storage?</label> <input id="has_storage" name="has_storage" type="checkbox" checked={hasStorage} onChange={(e) => setHasStorage(e.target.checked)} /></p>

                <input value={"Add?"} onClick={() => (AdditionButton())} type="button" />
            </div>
        </>
    );
};

export default ApartmentSell;
