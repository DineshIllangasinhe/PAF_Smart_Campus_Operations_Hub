package com.smartcampus.catalogue.service;

import com.smartcampus.catalogue.domain.ResourceType;
import com.smartcampus.catalogue.dto.ResourceRequestDto;
import com.smartcampus.catalogue.dto.ResourceResponseDto;

import java.util.List;

public interface ResourceService {

    ResourceResponseDto createResource(ResourceRequestDto requestDto);

    List<ResourceResponseDto> getAllResources();

    ResourceResponseDto getResourceById(String id);

    ResourceResponseDto updateResource(String id, ResourceRequestDto requestDto);

    void deleteResource(String id);

    List<ResourceResponseDto> searchByType(ResourceType type);

    List<ResourceResponseDto> searchByMinCapacity(int capacity);

    List<ResourceResponseDto> searchByLocation(String location);
}
