import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Footer from "./components/Footer";
import AddVehicle from "./pages/AddVehicle";


function App() {
  const [vehicles, setVehicles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingVehicle, setDeletingVehicle] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deleteSuccess, setDeleteSuccess] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [selectedYear, setSelectedYear] = useState("All");
  const [manuals, setManuals] = useState([]);
  const [vehiclesLoading, setVehiclesLoading] = useState(true);
  const [vehiclesError, setVehiclesError] = useState("");
  const [manualsLoading, setManualsLoading] = useState(false);
  const [manualsError, setManualsError] = useState("");
  const [formSuccessMessage, setFormSuccessMessage] = useState("");
  const [isSavingManual, setIsSavingManual] = useState(false);
  const [manualSuccess, setManualSuccess] = useState("");

  // Determine whether vehicle deletion is unavailable
  const deletionDisabled =
    isSubmitting ||
    isDeleting ||
    isSavingManual ||
    Boolean(editingVehicle) ||
    Boolean(deletingVehicle);

  // Prevent creation and editing while deletion is pending
  const vehicleFormBlocked =
    isDeleting ||
    isSavingManual ||
    Boolean(deletingVehicle);

  // Retrieve vehicles from the Spring Boot API
  useEffect(() => {
    let ignore = false;

    fetch("http://localhost:8080/api/vehicles")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to retrieve vehicles");
        }

        return response.json();
      })
      .then((data) => {
        if (!ignore) {
          setVehicles(data);
        }
      })
      .catch((error) => {
        if (!ignore) {
          setVehiclesError("Unable to retrieve vehicles.");
          console.error("Error fetching vehicles:", error);
        }
      })
      .finally(() => {
        if (!ignore) {
          setVehiclesLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  // Retrieve manuals for the selected vehicle
  const selectedVehicleId = selectedVehicle?.id;

  useEffect(() => {
    if (!selectedVehicleId) {
      return;
    }

    let ignore = false;

    fetch(
      `http://localhost:8080/api/manuals/vehicle/${selectedVehicleId}`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to retrieve manuals");
        }

        return response.json();
      })
      .then((data) => {
        if (!ignore) {
          setManuals(data);
        }
      })
      .catch((error) => {
        if (!ignore) {
          setManualsError("Unable to retrieve manuals.");
          console.error("Error fetching manuals:", error);
        }
      })
      .finally(() => {
        if (!ignore) {
          setManualsLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [selectedVehicleId]);

  // Only display manuals belonging to the selected vehicle
  const selectedManuals = manuals.filter(
    (manual) => manual.vehicle.id === selectedVehicle?.id
  );

  // Generate unique year options from database vehicles
  const availableYears = [];

  for (const vehicle of vehicles) {
    if (!availableYears.includes(vehicle.year)) {
      availableYears.push(vehicle.year);
    }
  }

  availableYears.sort((a, b) => a - b);

  // Determine the valid selected year
  const validSelectedYear =
    selectedYear === "All" ||
      availableYears.includes(Number(selectedYear))
      ? selectedYear
      : "All";

  // Filter vehicles by search text, vehicle type, and selected year
  const filteredVehicles = vehicles.filter((vehicle) => {
    const searchText = searchTerm.toLowerCase();

    const matchesSearch =
      vehicle.make.toLowerCase().includes(searchText) ||
      vehicle.model.toLowerCase().includes(searchText);

    const matchesType =
      selectedType === "All" || vehicle.type === selectedType;

    const matchesYear =
      validSelectedYear === "All" ||
      vehicle.year === Number(validSelectedYear);

    return matchesSearch && matchesType && matchesYear;
  });

  // Select a vehicle and prepare its manual state
  function selectVehicle(vehicle) {
    if (isSavingManual || selectedVehicle?.id === vehicle?.id) {
      return;
    }

    setSelectedVehicle(vehicle);
    setManuals([]);
    setManualsError("");
    setManualSuccess("");
    setManualsLoading(Boolean(vehicle));
  }

  // Add a vehicle to favorites only if it is not already saved 
  function addToFavorites(vehicle) {
    const alreadyFavorite = favorites.some(
      (favorite) => favorite.id === vehicle.id
    );

    if (!alreadyFavorite) {
      setFavorites([...favorites, vehicle]);
    }
  }

  // Create a new manual using the Spring Boot API
  function addManual(newManual) {
    setManualSuccess("");
    setIsSavingManual(true);

    return fetch("http://localhost:8080/api/manuals", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newManual)
    })
      .then((response) => {
        if (response.status === 409) {
          throw new Error("This manual already exists.");
        }

        if (response.status === 404) {
          throw new Error("Vehicle not found.");
        }

        if (!response.ok) {
          throw new Error("Unable to add manual.");
        }

        return response.json();
      })
      .then((savedManual) => {
        setManuals((previousManuals) => [
          ...previousManuals,
          savedManual
        ]);

        setManualSuccess("Manual added successfully!");

        return savedManual;
      })
      .finally(() => {
        setIsSavingManual(false);
      });
  }

  // Create a new vehicle using the Spring Boot API
  function addVehicle(newVehicle) {
    return fetch("http://localhost:8080/api/vehicles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newVehicle)
    })
      .then((response) => {
        if (response.status === 409) {
          throw new Error("This vehicle already exists.");
        }

        if (!response.ok) {
          throw new Error("Unable to add vehicle.");
        }

        return response.json();
      })
      .then((savedVehicle) => {
        setVehicles((previousVehicles) => [
          ...previousVehicles,
          savedVehicle
        ]);

        return savedVehicle;
      });
  }

  // Select a vehicle to edit
  function startEditingVehicle(vehicle) {
    if (isSubmitting || vehicleFormBlocked) {
      return;
    }

    setFormSuccessMessage("");
    setEditingVehicle(vehicle);
  }

  // Cancel vehicle editing
  function cancelEditingVehicle() {
    setEditingVehicle(null);
  }

  // Update an existing vehicle using the Spring Boot API
  function updateVehicle(vehicleId, updatedVehicle) {
    return fetch(`http://localhost:8080/api/vehicles/${vehicleId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedVehicle)
    })
      .then((response) => {
        if (response.status === 409) {
          throw new Error("This vehicle already exists.");
        }

        if (response.status === 404) {
          throw new Error("Vehicle not found.");
        }

        if (!response.ok) {
          throw new Error("Unable to update vehicle.");
        }

        return response.json();
      })
      .then((savedVehicle) => {
        // Update the main vehicle list
        setVehicles((previousVehicles) =>
          previousVehicles.map((vehicle) =>
            vehicle.id === savedVehicle.id
              ? savedVehicle
              : vehicle
          )
        );

        // Update the vehicle in favorites if it exists
        setFavorites((previousFavorites) =>
          previousFavorites.map((favorite) =>
            favorite.id === savedVehicle.id
              ? savedVehicle
              : favorite
          )
        );

        // Update the selected vehicle if it matches
        setSelectedVehicle((previousSelectedVehicle) =>
          previousSelectedVehicle?.id === savedVehicle.id
            ? savedVehicle
            : previousSelectedVehicle
        );

        return savedVehicle;
      });
  }

  // Select a vehicle for deletion
  function startDeletingVehicle(vehicle) {
    if (deletionDisabled) {
      return;
    }

    setDeleteError("");
    setDeleteSuccess("");
    setDeletingVehicle(vehicle);
  }

  // Cancel vehicle deletion
  function cancelDeletingVehicle() {
    if (isDeleting) {
      return;
    }

    setDeletingVehicle(null);
    setDeleteError("");
  }

  // Delete an existing vehicle using the Spring Boot API
  function deleteVehicle(vehicleId) {
    return fetch(`http://localhost:8080/api/vehicles/${vehicleId}`, {
      method: "DELETE"
    })
      .then((response) => {
        if (response.status === 409) {
          throw new Error(
            "Cannot delete a vehicle with associated manuals."
          );
        }

        if (response.status === 404) {
          throw new Error("Vehicle not found.");
        }

        if (!response.ok) {
          throw new Error("Unable to delete vehicle.");
        }
      })

      .then(() => {
        // Remove the vehicle from the main vehicle list
        setVehicles((previousVehicles) =>
          previousVehicles.filter(
            (vehicle) => vehicle.id !== vehicleId
          )
        );

        // Remove the vehicle from favorites if it exists
        setFavorites((previousFavorites) =>
          previousFavorites.filter(
            (favorite) => favorite.id !== vehicleId
          )
        );

        // Clear the selected vehicle if it was deleted
        setSelectedVehicle((previousSelectedVehicle) =>
          previousSelectedVehicle?.id === vehicleId
            ? null
            : previousSelectedVehicle
        );
      });
  }

  // Confirm the selected vehicle deletion
  function confirmDeletingVehicle() {
    if (
      !deletingVehicle ||
      isDeleting ||
      isSubmitting ||
      editingVehicle
    ) {
      return;
    }

    setDeleteError("");
    setDeleteSuccess("");
    setIsDeleting(true);

    deleteVehicle(deletingVehicle.id)
      .then(() => {
        setDeleteSuccess("Vehicle deleted successfully!");
        setDeletingVehicle(null);
      })
      .catch((error) => {
        setDeleteError(error.message);
      })
      .finally(() => {
        setIsDeleting(false);
      });
  }

  // Remove a vehicle from favorites using its id
  function removeFromFavorites(vehicleId) {
    const updatedFavorites = favorites.filter(
      (favorite) => favorite.id !== vehicleId
    );

    setFavorites(updatedFavorites);
  }

  return (
    <main>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
              selectedYear={validSelectedYear}
              setSelectedYear={setSelectedYear}
              availableYears={availableYears}
              filteredVehicles={filteredVehicles}
              vehiclesLoading={vehiclesLoading}
              vehiclesError={vehiclesError}
              selectedVehicle={selectedVehicle}
              setSelectedVehicle={selectVehicle}
              manuals={selectedManuals}
              manualsLoading={Boolean(selectedVehicle) && manualsLoading}
              manualsError={selectedVehicle ? manualsError : ""}
              addToFavorites={addToFavorites}
              editingVehicle={editingVehicle}
              startEditingVehicle={startEditingVehicle}
              cancelEditingVehicle={cancelEditingVehicle}
              updateVehicle={updateVehicle}
              isSubmitting={isSubmitting}
              setIsSubmitting={setIsSubmitting}
              deletingVehicle={deletingVehicle}
              isDeleting={isDeleting}
              deleteError={deleteError}
              deleteSuccess={deleteSuccess}
              startDeletingVehicle={startDeletingVehicle}
              cancelDeletingVehicle={cancelDeletingVehicle}
              deletionDisabled={deletionDisabled}
              confirmDeletingVehicle={confirmDeletingVehicle}
              vehicleFormBlocked={vehicleFormBlocked}
              formSuccessMessage={formSuccessMessage}
              setFormSuccessMessage={setFormSuccessMessage}
              addManual={addManual}
              isSavingManual={isSavingManual}
              manualSuccess={manualSuccess}
            />
          }
        />

        <Route
          path="/add-vehicle"
          element={
            <AddVehicle
              addVehicle={addVehicle}
              vehiclesLoading={vehiclesLoading}
              vehiclesError={vehiclesError}
              editingVehicle={editingVehicle}
              isSubmitting={isSubmitting}
              setIsSubmitting={setIsSubmitting}
              vehicleFormBlocked={vehicleFormBlocked}
              formSuccessMessage={formSuccessMessage}
              setFormSuccessMessage={setFormSuccessMessage}
            />
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              setSelectedVehicle={selectVehicle}
              removeFromFavorites={removeFromFavorites}
            />
          }
        />

        <Route
          path="/about"
          element={<About />}
        />
      </Routes>

      <Footer />

    </main>
  );
}

export default App;