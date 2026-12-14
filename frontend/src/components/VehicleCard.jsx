function VehicleCard({ vehicle, onView, onFavorite, onEdit, isSubmitting, onDelete, deletionDisabled }) {
    return (
        <article className="vehicle-card">
            <h2>
                {vehicle.year} {vehicle.make} {vehicle.model}
            </h2>

            <p>{vehicle.type}</p>

            <button onClick={onView}>
                View Vehicle
            </button>

            <button onClick={() => onFavorite(vehicle)}>
                Add to Favorites
            </button>

            {onEdit && (
                <button
                    onClick={() => onEdit(vehicle)}
                    disabled={isSubmitting}
                >
                    Edit Vehicle
                </button>
            )}

            {onDelete && (
                <button
                    type="button"
                    onClick={() => onDelete(vehicle)}
                    disabled={isSubmitting || deletionDisabled}
                >
                    Delete Vehicle
                </button>
            )}

        </article>
    );
}

export default VehicleCard;