package com.lifelink.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class BloodRequestDto {

    @NotBlank(message = "Blood group is required")
    private String bloodGroup;

    @NotNull(message = "Units needed is required")
    @Min(value = 1, message = "At least 1 unit required")
    private Integer unitsNeeded;

    private String urgency = "NORMAL";
    private Long hospitalId;
    private String notes;
}
