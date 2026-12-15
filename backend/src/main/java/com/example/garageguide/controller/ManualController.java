
package com.example.garageguide.controller;

import com.example.garageguide.model.Manual;
import com.example.garageguide.model.Vehicle;
import com.example.garageguide.repository.ManualRepository;
import com.example.garageguide.repository.VehicleRepository;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/manuals")
public class ManualController {

    private final ManualRepository manualRepository;
    private final VehicleRepository vehicleRepository;

    public ManualController(ManualRepository manualRepository,
                            VehicleRepository vehicleRepository) {
        this.manualRepository = manualRepository;
        this.vehicleRepository = vehicleRepository;
    }

    // GET all manuals
    @GetMapping
    public List<Manual> getAllManuals() {
        return manualRepository.findAll();
    }

    // GET manual by ID
    @GetMapping("/{id}")
    public ResponseEntity<Manual> getManualById(@PathVariable Long id) {

        Optional<Manual> manual = manualRepository.findById(id);

        if (manual.isPresent()) {
            return ResponseEntity.ok(manual.get());
        }

        return ResponseEntity.notFound().build();
    }

    // GET manuals by vehicle ID
    @GetMapping("/vehicle/{vehicleId}")
    public ResponseEntity<List<Manual>> getManualsByVehicleId(
            @PathVariable Long vehicleId) {

        Optional<Vehicle> vehicle =
                vehicleRepository.findById(vehicleId);

        if (vehicle.isPresent()) {
            return ResponseEntity.ok(
                    manualRepository.findByVehicleId(vehicleId));
        }

        return ResponseEntity.notFound().build();
    }



    // POST create a manual
    @PostMapping
    public ResponseEntity<Manual> createManual(
            @Valid @RequestBody Manual manual) {

        if (manual.getVehicle().getId() == null) {
            return ResponseEntity.badRequest().build();
        }

        Optional<Vehicle> vehicle =
                vehicleRepository.findById(
                        manual.getVehicle().getId());

        if (vehicle.isPresent()) {

            boolean alreadyExists =
                    manualRepository
                            .existsByVehicleIdAndManualTypeIgnoreCase(
                                    vehicle.get().getId(),
                                    manual.getManualType());

            if (alreadyExists) {
                return ResponseEntity.status(HttpStatus.CONFLICT).build();
            }

            manual.setId(null);
            manual.setVehicle(vehicle.get());

            return ResponseEntity.ok(
                    manualRepository.save(manual));
        }

        return ResponseEntity.notFound().build();
    }


    // PUT update an existing manual
    @PutMapping("/{id}")
    public ResponseEntity<Manual> updateManual(
            @PathVariable Long id,
            @Valid @RequestBody Manual updatedManual) {

        Optional<Manual> manual = manualRepository.findById(id);

        if (!manual.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        if (updatedManual.getVehicle().getId() == null) {
            return ResponseEntity.badRequest().build();
        }

        Optional<Vehicle> vehicle =
                vehicleRepository.findById(
                        updatedManual.getVehicle().getId());

        if (!vehicle.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        boolean alreadyExists =
                manualRepository
                        .existsByVehicleIdAndManualTypeIgnoreCaseAndIdNot(
                                vehicle.get().getId(),
                                updatedManual.getManualType(),
                                id);

        if (alreadyExists) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        Manual existingManual = manual.get();

        existingManual.setManualType(updatedManual.getManualType());
        existingManual.setUrl(updatedManual.getUrl());
        existingManual.setVehicle(vehicle.get());

        return ResponseEntity.ok(
                manualRepository.save(existingManual));
    }


    // DELETE an existing manual
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteManual(@PathVariable Long id) {

        Optional<Manual> manual = manualRepository.findById(id);

        if (manual.isPresent()) {
            manualRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}
