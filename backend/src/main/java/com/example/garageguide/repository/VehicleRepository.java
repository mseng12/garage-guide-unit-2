
package com.example.garageguide.repository;

import com.example.garageguide.model.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VehicleRepository extends JpaRepository<Vehicle, Long> {

    boolean existsByYearAndMakeIgnoreCaseAndModelIgnoreCaseAndTypeIgnoreCase(
            int year, String make, String model, String type);

    boolean existsByYearAndMakeIgnoreCaseAndModelIgnoreCaseAndTypeIgnoreCaseAndIdNot(
            int year, String make, String model, String type, Long id);
}
