import { useState, useEffect } from "react";

function VehicleForm({
    onAddVehicle,
    vehiclesLoading,
    vehiclesError,
    editingVehicle,
    onUpdateVehicle,
    onCancelEdit,
    isSubmitting,
    setIsSubmitting
}) {

    const [year, setYear] = useState("");
    const [make, setMake] = useState("");
    const [model, setModel] = useState("");
    const [type, setType] = useState("Car");
    const [formError, setFormError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const formDisabled = isSubmitting || vehiclesLoading || Boolean(vehiclesError);
    const isEditing = editingVehicle !== null;

    // Populate form fields when a vehicle is selected for editing
    useEffect(() => {
        if (editingVehicle) {
            setYear(String(editingVehicle.year));
            setMake(editingVehicle.make);
            setModel(editingVehicle.model);
            setType(editingVehicle.type);

            setFormError("");
            setSuccessMessage("");
        } else {
            setYear("");
            setMake("");
            setModel("");
            setType("Car");
        }
    }, [editingVehicle]);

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
            .then((savedVehicle) => {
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

                console.log("Saved vehicle:", savedVehicle);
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

            {vehiclesLoading && <p>Waiting for vehicles to load...</p>}

            {vehiclesError && (
                <p>Vehicle changes are unavailable. Please reload the page.</p>
            )}

            {formError && <p role="alert">{formError}</p>}
            {successMessage && <p role="status">{successMessage}</p>}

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