package com.lifelink.service;

import com.lifelink.entity.BloodInventory;
import com.lifelink.entity.Hospital;
import com.lifelink.exception.ResourceNotFoundException;
import com.lifelink.repository.BloodInventoryRepository;
import com.lifelink.repository.HospitalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BloodInventoryService {

    private final BloodInventoryRepository inventoryRepository;
    private final HospitalRepository hospitalRepository;

    public List<String> searchByBloodGroup(String bloodGroup) {
        return inventoryRepository.findAvailableByBloodGroup(bloodGroup).stream()
                .map(inv -> inv.getHospital().getHospitalName() + " (" + inv.getHospital().getCity() + "): "
                        + inv.getUnits() + " units of " + inv.getBloodGroup())
                .collect(Collectors.toList());
    }

    @Transactional
    public String addOrUpdateStock(Long hospitalId, String bloodGroup, Integer units, LocalDate expiryDate) {
        Hospital hospital = hospitalRepository.findById(hospitalId)
                .orElseThrow(() -> new ResourceNotFoundException("Hospital not found"));

        BloodInventory inventory = inventoryRepository
                .findByHospitalIdAndBloodGroup(hospitalId, bloodGroup)
                .orElse(BloodInventory.builder()
                        .hospital(hospital)
                        .bloodGroup(bloodGroup)
                        .units(0)
                        .build());

        inventory.setUnits(inventory.getUnits() + units);
        if (expiryDate != null) {
            inventory.setExpiryDate(expiryDate);
        }
        inventoryRepository.save(inventory);

        return "Stock updated: " + bloodGroup + " now has " + inventory.getUnits() + " units";
    }

    public List<String> getHospitalInventory(Long hospitalId) {
        return inventoryRepository.findByHospitalId(hospitalId).stream()
                .map(inv -> inv.getBloodGroup() + " : " + inv.getUnits() + " Units")
                .collect(Collectors.toList());
    }
}
