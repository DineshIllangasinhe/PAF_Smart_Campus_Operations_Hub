package com.smartcampus.catalogue.service;

import com.smartcampus.catalogue.domain.Resource;
import com.smartcampus.catalogue.domain.ResourceType;
import com.smartcampus.catalogue.dto.ResourceRequestDto;
import com.smartcampus.catalogue.dto.ResourceResponseDto;
import com.smartcampus.catalogue.exception.ResourceNotFoundException;
import com.smartcampus.catalogue.mapper.ResourceMapper;
import com.smartcampus.catalogue.persistence.ResourceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class ResourceServiceImpl implements ResourceService {

    private final ResourceRepository resourceRepository;
    private final ResourceMapper resourceMapper;

    @Override
    public ResourceResponseDto createResource(ResourceRequestDto requestDto) {
        log.info("Creating new resource with name: {}", requestDto.getName());
        Resource resource = resourceMapper.toEntity(requestDto);
        Resource savedResource = resourceRepository.save(resource);
        log.info("Resource created successfully with id: {}", savedResource.getId());
        return resourceMapper.toResponseDto(savedResource);
    }

    @Override
    public List<ResourceResponseDto> getAllResources() {
        log.info("Fetching all resources");
        List<Resource> resources = resourceRepository.findAll();
        log.info("Found {} resources", resources.size());
        return resourceMapper.toResponseDtoList(resources);
    }

    @Override
    public ResourceResponseDto getResourceById(String id) {
        log.info("Fetching resource with id: {}", id);
        Resource resource = findResourceOrThrow(id);
        return resourceMapper.toResponseDto(resource);
    }

    @Override
    public ResourceResponseDto updateResource(String id, ResourceRequestDto requestDto) {
        log.info("Updating resource with id: {}", id);
        Resource existingResource = findResourceOrThrow(id);
        resourceMapper.updateEntityFromDto(requestDto, existingResource);
        Resource updatedResource = resourceRepository.save(existingResource);
        log.info("Resource updated successfully with id: {}", id);
        return resourceMapper.toResponseDto(updatedResource);
    }

    @Override
    public void deleteResource(String id) {
        log.info("Deleting resource with id: {}", id);
        Resource resource = findResourceOrThrow(id);
        resourceRepository.delete(resource);
        log.info("Resource deleted successfully with id: {}", id);
    }

    @Override
    public List<ResourceResponseDto> searchByType(ResourceType type) {
        log.info("Searching resources by type: {}", type);
        List<Resource> resources = resourceRepository.findByType(type);
        log.info("Found {} resources with type: {}", resources.size(), type);
        return resourceMapper.toResponseDtoList(resources);
    }

    @Override
    public List<ResourceResponseDto> searchByMinCapacity(int capacity) {
        log.info("Searching resources with minimum capacity: {}", capacity);
        List<Resource> resources = resourceRepository.findByCapacityGreaterThanEqual(capacity);
        log.info("Found {} resources with capacity >= {}", resources.size(), capacity);
        return resourceMapper.toResponseDtoList(resources);
    }

    @Override
    public List<ResourceResponseDto> searchByLocation(String location) {
        log.info("Searching resources by location: {}", location);
        List<Resource> resources = resourceRepository.findByLocationContainingIgnoreCase(location);
        log.info("Found {} resources in location: {}", resources.size(), location);
        return resourceMapper.toResponseDtoList(resources);
    }

    private Resource findResourceOrThrow(String id) {
        return resourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found with id: " + id));
    }
}
