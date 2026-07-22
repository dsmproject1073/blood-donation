package com.lifelink.repository;

import com.lifelink.entity.Donor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DonorRepository extends JpaRepository<Donor, Long> {
    Optional<Donor> findByUserId(Long userId);
    List<Donor> findByBloodGroupAndCity(String bloodGroup, String city);
    List<Donor> findByBloodGroup(String bloodGroup);
    List<Donor> findByIsAvailableTrue();
}
