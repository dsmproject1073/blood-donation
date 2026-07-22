package com.lifelink.repository;

import com.lifelink.entity.BloodInventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BloodInventoryRepository extends JpaRepository<BloodInventory, Long> {
    List<BloodInventory> findByHospitalId(Long hospitalId);
    Optional<BloodInventory> findByHospitalIdAndBloodGroup(Long hospitalId, String bloodGroup);

    @Query("SELECT b FROM BloodInventory b WHERE b.bloodGroup = :bloodGroup AND b.units > 0")
    List<BloodInventory> findAvailableByBloodGroup(String bloodGroup);
}
