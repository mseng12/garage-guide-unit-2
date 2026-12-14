import { useState } from "react";

function VehicleForm() {

    const [year, setYear] = useState("");
    const [make, setMake] = useState("");
    const [model, setModel] = useState("");
    const [type, setType] = useState("Car");
    const [formError, setFormError] = useState("");

    // Handle vehicle form submission
    function handleSubmit(event) {
        event.preventDefault();

        setFormError("");

        const newVehicle = {
            year: Number(year),
            make: make.trim(),
            model: model.trim(),
            type: type
        };

        if (!Number.isInteger(newVehicle.year) || newVehicle.year < 1) {
            setFormError("Please enter a valid vehicle year.");
            return;
        }

        if (newVehicle.make === "" || newVehicle.model === "") {
            setFormError("Make and model are required.");
            return;
        }

        console.log("New vehicle:", newVehicle);
    }

    return (
        <section className="vehicle-form">
            <h2>Add New Vehicle</h2>

            {formError && <p role="alert">{formError}</p>}

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="vehicleYear">Year:</label>
                    <input
                        id="vehicleYear"
                        type="number"
                        value={year}
                        onChange={(event) => setYear(event.target.value)}
                        min="1"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="vehicleMake">Make:</label>
                    <input
                        id="vehicleMake"
                        type="text"
                        value={make}
                        onChange={(event) => setMake(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="vehicleModel">Model:</label>
                    <input
                        id="vehicleModel"
                        type="text"
                        value={model}
                        onChange={(event) => setModel(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="vehicleType">Vehicle Type:</label>
                    <select
                        id="vehicleType"
                        value={type}
                        onChange={(event) => setType(event.target.value)}
                        required
                    >
                        <option value="Car">Car</option>
                        <option value="Motorcycle">Motorcycle</option>
                    </select>
                </div>

                <button type="submit">Add Vehicle</button>
            </form>
        </section>
    );
}

export default VehicleForm;