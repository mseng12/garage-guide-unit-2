function VehicleCard({ vehicle, onView, onFavorite, onEdit, isSubmitting }) {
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

        </article>
    );
}

export default VehicleCard;