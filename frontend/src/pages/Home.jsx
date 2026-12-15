import VehicleCard from "../components/VehicleCard";
import coverLogo from "../assets/coverLogo.jpg";
import VehicleForm from "../components/VehicleForm";
import StatusMessage from "../components/StatusMessage";
import ManualForm from "../components/ManualForm";

function Home({
  searchTerm,
  setSearchTerm,
  selectedType,
  setSelectedType,
  selectedYear,
  setSelectedYear,
  availableYears,
  filteredVehicles,
  vehiclesLoading,
  vehiclesError,
  selectedVehicle,
  setSelectedVehicle,
  manuals,
  manualsLoading,
  manualsError,
  addToFavorites,
  editingVehicle,
  startEditingVehicle,
  cancelEditingVehicle,
  updateVehicle,
  isSubmitting,
  setIsSubmitting,
  deletingVehicle,
  isDeleting,
  deleteError,
  deleteSuccess,
  startDeletingVehicle,
  cancelDeletingVehicle,
  deletionDisabled,
  confirmDeletingVehicle,
  vehicleFormBlocked,
  formSuccessMessage,
  setFormSuccessMessage,
  addManual,
  isSavingManual,
  manualSuccess,
}) {

  return (
    <>
      <p className="intro-text">
        Find vehicle information, browse manuals, and save your favorite cars and motorcycles.
      </p>

      <img
        src={coverLogo}
        alt="Garage Guide logo with a car and motorcycle inside a garage"
        className="cover-logo"
      />

      {editingVehicle ? (
        <VehicleForm
          key={editingVehicle.id}
          vehiclesLoading={vehiclesLoading}
          vehiclesError={vehiclesError}
          editingVehicle={editingVehicle}
          onUpdateVehicle={updateVehicle}
          onCancelEdit={cancelEditingVehicle}
          isSubmitting={isSubmitting}
          setIsSubmitting={setIsSubmitting}
          vehicleFormBlocked={vehicleFormBlocked}
          successMessage={formSuccessMessage}
          setSuccessMessage={setFormSuccessMessage}
        />
      ) : (
        <StatusMessage message={formSuccessMessage} />
      )}

      <StatusMessage
        message={deleteError}
        type="error"
      />

      <StatusMessage message={deleteSuccess} />
      {deletingVehicle && (
        <section className="delete-confirmation">
          <h2>Confirm Vehicle Deletion</h2>

          <p>
            Are you sure you want to delete the{" "}
            {deletingVehicle.year}{" "}
            {deletingVehicle.make}{" "}
            {deletingVehicle.model}?
          </p>

          <p>This action cannot be undone.</p>

          <button
            type="button"
            onClick={confirmDeletingVehicle}
            disabled={isDeleting || isSubmitting || Boolean(editingVehicle)}
          >
            {isDeleting ? "Deleting Vehicle..." : "Confirm Delete"}
          </button>

          <button
            type="button"
            onClick={cancelDeletingVehicle}
            disabled={isDeleting}
          >
            Cancel
          </button>
        </section>
      )}

      <div className="search-section">
        <label htmlFor="vehicleSearch">Search vehicles:</label>

        <input
          id="vehicleSearch"
          type="text"
          placeholder="Search by make or model"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <select
        value={selectedYear}
        onChange={(event) => setSelectedYear(event.target.value)}
      >
        <option value="All">All Years</option>

        {availableYears.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>

      <div className="filter-buttons">
        <button
          onClick={() => setSelectedType("All")}
          aria-pressed={selectedType === "All"}
        >
          All
        </button>

        <button
          onClick={() => setSelectedType("Car")}
          aria-pressed={selectedType === "Car"}
        >
          Cars
        </button>

        <button
          onClick={() => setSelectedType("Motorcycle")}
          aria-pressed={selectedType === "Motorcycle"}
        >
          Motorcycles
        </button>
      </div>

      {selectedVehicle && (
        <section className="selected-vehicle">
          <h2>Selected Vehicle</h2>

          <p>
            {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
          </p>

          <p>{selectedVehicle.type}</p>

          <h3>Manuals</h3>

          {manualsLoading ? (
            <p>Loading manuals...</p>
          ) : manualsError ? (
            <p role="alert">{manualsError}</p>
          ) : manuals.length > 0 ? (
            manuals.map((manual) => (
              <p key={manual.id}>
                <a
                  href={manual.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {manual.manualType}
                </a>
              </p>
            ))
          ) : (
            <p>No manuals currently available.</p>
          )}
          <StatusMessage message={manualSuccess} />

          {!manualsLoading &&
            !manualsError &&
            !editingVehicle &&
            !deletingVehicle &&
            !isSubmitting && (
              <ManualForm
                key={selectedVehicle.id}
                selectedVehicle={selectedVehicle}
                editingManual={null}
                onSaveManual={addManual}
                isSaving={isSavingManual}
                onCancel={() => setSelectedVehicle(null)}
              />
            )}
        </section>
      )}

      {vehiclesLoading ? (
        <p>Loading vehicles...</p>
      ) : vehiclesError ? (
        <p role="alert">{vehiclesError}</p>
      ) : filteredVehicles.length > 0 ? (
        <section className="vehicle-grid">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onView={() => setSelectedVehicle(vehicle)}
              onFavorite={addToFavorites}
              onEdit={startEditingVehicle}
              isSubmitting={isSubmitting || vehicleFormBlocked}
              onDelete={startDeletingVehicle}
              deletionDisabled={deletionDisabled}
            />
          ))}
        </section>
      ) : (
        <p>No vehicles found.</p>
      )}
    </>
  );
}

export default Home;