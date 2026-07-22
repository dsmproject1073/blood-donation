package com.lifelink.service;

import com.lifelink.dto.request.BloodRequestDto;
import com.lifelink.entity.*;
import com.lifelink.exception.*;
import com.lifelink.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BloodRequestService {

    private final BloodRequestRepository requestRepository;
    private final UserRepository userRepository;
    private final HospitalRepository hospitalRepository;

    @Transactional
    public BloodRequest createRequest(Long userId, BloodRequestDto dto) {
        User requester = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Hospital hospital = null;
        if (dto.getHospitalId() != null) {
            hospital = hospitalRepository.findById(dto.getHospitalId())
                    .orElseThrow(() -> new ResourceNotFoundException("Hospital not found"));
        }

        BloodRequest request = BloodRequest.builder()
                .requester(requester)
                .hospital(hospital)
                .bloodGroup(dto.getBloodGroup())
                .unitsNeeded(dto.getUnitsNeeded())
                .urgency(dto.getUrgency() != null ? dto.getUrgency() : "NORMAL")
                .notes(dto.getNotes())
                .status("PENDING")
                .build();

        return requestRepository.save(request);
    }

    public List<BloodRequest> getMyRequests(Long userId) {
        return requestRepository.findByRequesterId(userId);
    }

    public List<BloodRequest> getAllRequests() {
        return requestRepository.findAll();
    }

    public List<BloodRequest> getHospitalRequests(Long hospitalId) {
        return requestRepository.findByHospitalId(hospitalId);
    }

    @Transactional
    public BloodRequest updateStatus(Long requestId, String status) {
        BloodRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found"));
        request.setStatus(status);
        return requestRepository.save(request);
    }
}