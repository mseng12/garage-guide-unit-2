package com.example.garageguide.repository;

import com.example.garageguide.model.Manual;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ManualRepository extends JpaRepository<Manual, Long> {

    List<Manual> findByVehicleId(Long vehicleId);

    boolean existsByVehicleIdAndManualTypeIgnoreCase(
            Long vehicleId, String manualType);

    boolean existsByVehicleIdAndManualTypeIgnoreCaseAndIdNot(
            Long vehicleId, String manualType, Long id);
}