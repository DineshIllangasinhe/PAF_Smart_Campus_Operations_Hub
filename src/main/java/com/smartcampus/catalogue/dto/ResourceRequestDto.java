package com.smartcampus.catalogue.dto;

import com.smartcampus.catalogue.domain.ResourceStatus;
import com.smartcampus.catalogue.domain.ResourceType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResourceRequestDto {

    @NotBlank(message = "Resource name must not be blank")
    private String name;

    @NotNull(message = "Resource type is required")
    private ResourceType type;

    @Positive(message = "Capacity must be a positive number")
    private int capacity;

    @NotBlank(message = "Location must not be blank")
    private String location;

    @NotNull(message = "Resource status is required")
    private ResourceStatus status;

    @Pattern(
        regexp = "^([01]\\d|2[0-3]):[0-5]\\d$",
        message = "availableFrom must be in HH:mm format (e.g. 08:00)"
    )
    private String availableFrom;

    @Pattern(
        regexp = "^([01]\\d|2[0-3]):[0-5]\\d$",
        message = "availableTo must be in HH:mm format (e.g. 18:00)"
    )
    private String availableTo;
}
