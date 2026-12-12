package com.example.garageguide.controller;

import com.example.garageguide.model.Manual;
import com.example.garageguide.model.Vehicle;
import com.example.garageguide.repository.ManualRepository;
import com.example.garageguide.repository.VehicleRepository;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/manuals")
public class ManualController {

    private final ManualRepository manualRepository;
    private final VehicleRepository vehicleRepository;

    public ManualController(ManualRepository manualRepository,
                            VehicleRepository vehicleRepository) {
        this.manualRepository = manualRepository;
        this.vehicleRepository = vehicleRepository;
    }

    @GetMapping
    public List<Manual> getAllManuals() {
        return manualRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Manual> getManualById(@PathVariable Long id) {

        Optional<Manual> manual = manualRepository.findById(id);

        if (manual.isPresent()) {
            return ResponseEntity.ok(manual.get());
        }

        return ResponseEntity.notFound().build();
    }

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

    @PostMapping
    public ResponseEntity<Manual> createManual(
            @Valid @RequestBody Manual manual) {

        if (manual.getVehicle().getId() == null) {
            return ResponseEntity.badRequest().build();
        }

        Optional<Vehicle> vehicle =
                vehicleRepository.findById(manual.getVehicle().getId());

        if (vehicle.isPresent()) {
            manual.setId(null);
            manual.setVehicle(vehicle.get());

            return ResponseEntity.ok(manualRepository.save(manual));
        }

        return ResponseEntity.notFound().build();
    }
}