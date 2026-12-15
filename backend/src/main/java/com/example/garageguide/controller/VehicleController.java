
package com.example.garageguide.controller;

import com.example.garageguide.model.Vehicle;
import com.example.garageguide.repository.VehicleRepository;
import com.example.garageguide.repository.ManualRepository;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/vehicles")
public class VehicleController {

    private final VehicleRepository vehicleRepository;
    private final ManualRepository manualRepository;

    public VehicleController(VehicleRepository vehicleRepository,
                             ManualRepository manualRepository) {
        this.vehicleRepository = vehicleRepository;
        this.manualRepository = manualRepository;
    }

    // GET all vehicles
    @GetMapping
    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    // GET vehicle by ID
    @GetMapping("/{id}")
    public ResponseEntity<Vehicle> getVehicleById(@PathVariable Long id) {

        Optional<Vehicle> vehicle = vehicleRepository.findById(id);

        if (vehicle.isPresent()) {
            return ResponseEntity.ok(vehicle.get());
        }

        return ResponseEntity.notFound().build();
    }


    // POST create a vehicle
    @PostMapping
    public ResponseEntity<Vehicle> createVehicle(
            @Valid @RequestBody Vehicle vehicle) {

        boolean alreadyExists =
                vehicleRepository
                        .existsByYearAndMakeIgnoreCaseAndModelIgnoreCaseAndTypeIgnoreCase(
                                vehicle.getYear(),
                                vehicle.getMake(),
                                vehicle.getModel(),
                                vehicle.getType());

        if (alreadyExists) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
        
        vehicle.setId(null);

        return ResponseEntity.ok(vehicleRepository.save(vehicle));
    }



    // PUT update an existing vehicle
    @PutMapping("/{id}")
    public ResponseEntity<Vehicle> updateVehicle(
            @PathVariable Long id,
            @Valid @RequestBody Vehicle updatedVehicle) {

        Optional<Vehicle> vehicle = vehicleRepository.findById(id);

        if (vehicle.isPresent()) {

            boolean alreadyExists =
                    vehicleRepository
                            .existsByYearAndMakeIgnoreCaseAndModelIgnoreCaseAndTypeIgnoreCaseAndIdNot(
                                    updatedVehicle.getYear(),
                                    updatedVehicle.getMake(),
                                    updatedVehicle.getModel(),
                                    updatedVehicle.getType(),
                                    id);

            if (alreadyExists) {
                return ResponseEntity.status(HttpStatus.CONFLICT).build();
            }

            Vehicle existingVehicle = vehicle.get();

            existingVehicle.setYear(updatedVehicle.getYear());
            existingVehicle.setMake(updatedVehicle.getMake());
            existingVehicle.setModel(updatedVehicle.getModel());
            existingVehicle.setType(updatedVehicle.getType());

            return ResponseEntity.ok(
                    vehicleRepository.save(existingVehicle));
        }

        return ResponseEntity.notFound().build();
    }


    // DELETE an existing vehicle
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVehicle(@PathVariable Long id) {

        Optional<Vehicle> vehicle = vehicleRepository.findById(id);

        if (!vehicle.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        if (!manualRepository.findByVehicleId(id).isEmpty()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        vehicleRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}
