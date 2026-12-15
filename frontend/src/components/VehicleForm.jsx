import { useState } from "react";
import StatusMessage from "./StatusMessage";

function VehicleForm({
    onAddVehicle,
    vehiclesLoading,
    vehiclesError,
    editingVehicle,
    onUpdateVehicle,
    onCancelEdit,
    isSubmitting,
    setIsSubmitting,
    vehicleFormBlocked,
    successMessage,
    setSuccessMessage
}) {

    const [year, setYear] = useState(
        editingVehicle ? String(editingVehicle.year) : ""
    );

    const [make, setMake] = useState(
        editingVehicle ? editingVehicle.make : ""
    );

    const [model, setModel] = useState(
        editingVehicle ? editingVehicle.model : ""
    );

    const [type, setType] = useState(
        editingVehicle ? editingVehicle.type : "Car"
    );
    const [formError, setFormError] = useState("");

    const formDisabled = isSubmitting || vehiclesLoading || Boolean(vehiclesError) || vehicleFormBlocked; const isEditing = editingVehicle !== null;

    // Handle vehicle form submission
    function handleSubmit(event) {
        event.preventDefault();

        if (formDisabled) {
            return;
        }

        setFormError("");
        setSuccessMessage("");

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

        setIsSubmitting(true);

        const request = isEditing
            ? onUpdateVehicle(editingVehicle.id, newVehicle)
            : onAddVehicle(newVehicle);

        request
            .then(() => {
                setSuccessMessage(
                    isEditing
                        ? "Vehicle updated successfully!"
                        : "Vehicle added successfully!"
                );

                if (isEditing) {
                    onCancelEdit();
                } else {
                    setYear("");
                    setMake("");
                    setModel("");
                    setType("Car");
                }


            })
            .catch((error) => {
                setFormError(error.message);
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    }

    // Cancel editing and clear form messages
    function handleCancel() {
        if (isSubmitting) {
            return;
        }

        setFormError("");
        setSuccessMessage("");
        onCancelEdit();
    }

    return (

        <section className="vehicle-form">
            <h2>{isEditing ? "Edit Vehicle" : "Add New Vehicle"}</h2>

            {vehicleFormBlocked && (
                <p> Confirm or cancel vehicle deletion before adding or editing vehicles.</p>
            )}

            {vehiclesLoading && <p>Waiting for vehicles to load...</p>}

            {vehiclesError && (
                <p>Vehicle changes are unavailable. Please reload the page.</p>
            )}

            <StatusMessage
                message={formError}
                type="error"
            />

            <StatusMessage message={successMessage} />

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
                        disabled={formDisabled} />
                </div>

                <div>
                    <label htmlFor="vehicleMake">Make:</label>
                    <input
                        id="vehicleMake"
                        type="text"
                        value={make}
                        onChange={(event) => setMake(event.target.value)}
                        required
                        disabled={formDisabled} />
                </div>

                <div>
                    <label htmlFor="vehicleModel">Model:</label>
                    <input
                        id="vehicleModel"
                        type="text"
                        value={model}
                        onChange={(event) => setModel(event.target.value)}
                        required
                        disabled={formDisabled} />
                </div>

                <div>
                    <label htmlFor="vehicleType">Vehicle Type:</label>
                    <select
                        id="vehicleType"
                        value={type}
                        onChange={(event) => setType(event.target.value)}
                        required
                        disabled={formDisabled}
                    >
                        <option value="Car">Car</option>
                        <option value="Motorcycle">Motorcycle</option>
                    </select>
                </div>

                <button type="submit" disabled={formDisabled}>
                    {isSubmitting
                        ? (isEditing ? "Updating Vehicle..." : "Adding Vehicle...")
                        : (isEditing ? "Update Vehicle" : "Add Vehicle")}
                </button>

                {isEditing && (
                    <button
                        type="button"
                        onClick={handleCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </button>
                )}
            </form>
        </section>
    );
}

export default VehicleForm;