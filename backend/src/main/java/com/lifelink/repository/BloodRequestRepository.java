package com.lifelink.repository;

import com.lifelink.entity.BloodRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BloodRequestRepository extends JpaRepository<BloodRequest, Long> {
    List<BloodRequest> findByRequesterId(Long requesterId);
    List<BloodRequest> findByHospitalId(Long hospitalId);
    List<BloodRequest> findByStatus(String status);
    List<BloodRequest> findByUrgency(String urgency);
}
