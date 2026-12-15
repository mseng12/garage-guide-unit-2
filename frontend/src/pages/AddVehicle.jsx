import { Link } from "react-router-dom";
import VehicleForm from "../components/VehicleForm";

function AddVehicle({
    addVehicle,
    vehiclesLoading,
    vehiclesError,
    editingVehicle,
    isSubmitting,
    setIsSubmitting,
    vehicleFormBlocked,
    formSuccessMessage,
    setFormSuccessMessage
}) {
    return (
        <section>
            {editingVehicle || vehicleFormBlocked ? (
                <>
                    <h2>Add New Vehicle</h2>

                    <p>
                        Complete or cancel your current vehicle
                        operation before adding another vehicle.
                    </p>

                    <Link to="/">Return Home</Link>
                </>
            ) : (
                <VehicleForm
                    onAddVehicle={addVehicle}
                    vehiclesLoading={vehiclesLoading}
                    vehiclesError={vehiclesError}
                    editingVehicle={null}
                    isSubmitting={isSubmitting}
                    setIsSubmitting={setIsSubmitting}
                    vehicleFormBlocked={vehicleFormBlocked}
                    successMessage={formSuccessMessage}
                    setSuccessMessage={setFormSuccessMessage}
                />
            )}
        </section>
    );
}

export default AddVehicle;