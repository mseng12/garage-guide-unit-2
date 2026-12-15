import ActionButton from "./ActionButton";

function VehicleCard({
    vehicle,
    onView,
    onFavorite,
    onEdit,
    isSubmitting,
    onDelete,
    deletionDisabled
}) {
    return (
        <article className="vehicle-card">
            <h2>
                {vehicle.year} {vehicle.make} {vehicle.model}
            </h2>

            <p>{vehicle.type}</p>

            <ActionButton onClick={onView}>
                View Vehicle
            </ActionButton>

            <ActionButton onClick={() => onFavorite(vehicle)}>
                Add to Favorites
            </ActionButton>

            {onEdit && (
                <ActionButton
                    onClick={() => onEdit(vehicle)}
                    disabled={isSubmitting}
                >
                    Edit Vehicle
                </ActionButton>
            )}

            {onDelete && (
                <ActionButton
                    onClick={() => onDelete(vehicle)}
                    disabled={isSubmitting || deletionDisabled}
                >
                    Delete Vehicle
                </ActionButton>
            )}
        </article>
    );
}

export default VehicleCard;