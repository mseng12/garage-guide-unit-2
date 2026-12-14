import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Footer from "./components/Footer";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [selectedYear, setSelectedYear] = useState("All");
  const [manuals, setManuals] = useState([]);
  const [vehiclesLoading, setVehiclesLoading] = useState(true);
  const [vehiclesError, setVehiclesError] = useState("");
  const [manualsLoading, setManualsLoading] = useState(false);
  const [manualsError, setManualsError] = useState("");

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
  useEffect(() => {
    if (!selectedVehicle) {
      return;
    }

    let ignore = false;

    setManualsLoading(true);
    setManualsError("");
    setManuals([]);

    fetch(`http://localhost:8080/api/manuals/vehicle/${selectedVehicle.id}`)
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
  }, [selectedVehicle]);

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

  // Filter vehicles by search text, vehicle type, and selected year
  const filteredVehicles = vehicles.filter((vehicle) => {
    const searchText = searchTerm.toLowerCase();

    const matchesSearch =
      vehicle.make.toLowerCase().includes(searchText) ||
      vehicle.model.toLowerCase().includes(searchText);

    const matchesType =
      selectedType === "All" || vehicle.type === selectedType;

    const matchesYear =
      selectedYear === "All" ||
      vehicle.year === Number(selectedYear);

    return matchesSearch && matchesType && matchesYear;
  });

  // Add a vehicle to favorites only if it is not already saved 
  function addToFavorites(vehicle) {
    const alreadyFavorite = favorites.some(
      (favorite) => favorite.id === vehicle.id
    );

    if (!alreadyFavorite) {
      setFavorites([...favorites, vehicle]);
    }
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
    if (isSubmitting) {
      return;
    }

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
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              availableYears={availableYears}
              filteredVehicles={filteredVehicles}
              vehiclesLoading={vehiclesLoading}
              vehiclesError={vehiclesError}
              selectedVehicle={selectedVehicle}
              setSelectedVehicle={setSelectedVehicle}
              manuals={selectedManuals}
              manualsLoading={manualsLoading}
              manualsError={manualsError}
              addToFavorites={addToFavorites}
              addVehicle={addVehicle}
              editingVehicle={editingVehicle}
              startEditingVehicle={startEditingVehicle}
              cancelEditingVehicle={cancelEditingVehicle}
              updateVehicle={updateVehicle}
              isSubmitting={isSubmitting}
              setIsSubmitting={setIsSubmitting}
            />
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              setSelectedVehicle={setSelectedVehicle}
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