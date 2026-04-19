package com.smartcampus.catalogue.dto;

import com.smartcampus.catalogue.domain.ResourceStatus;
import com.smartcampus.catalogue.domain.ResourceType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResourceResponseDto {

    private String id;
    private String name;
    private ResourceType type;
    private int capacity;
    private String location;
    private ResourceStatus status;
    private String availableFrom;
    private String availableTo;
    private Instant createdAt;
    private Instant updatedAt;
}
