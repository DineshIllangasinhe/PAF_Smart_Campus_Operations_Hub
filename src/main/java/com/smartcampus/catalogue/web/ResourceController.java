package com.smartcampus.catalogue.web;

import com.smartcampus.catalogue.domain.ResourceType;
import com.smartcampus.catalogue.dto.ResourceRequestDto;
import com.smartcampus.catalogue.dto.ResourceResponseDto;
import com.smartcampus.catalogue.service.ResourceService;
import com.smartcampus.common.api.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Module A — Facilities and Assets catalogue REST API.
 */
@Slf4j
@RestController
@RequestMapping("/api/resources")
@RequiredArgsConstructor
public class ResourceController {

    private final ResourceService resourceService;

    @PostMapping
    public ResponseEntity<ApiResponse<ResourceResponseDto>> createResource(
            @Valid @RequestBody ResourceRequestDto requestDto) {

        log.info("POST /api/resources - Creating resource: {}", requestDto.getName());
        ResourceResponseDto created = resourceService.createResource(requestDto);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Resource created successfully", created));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ResourceResponseDto>>> getAllResources() {
        log.info("GET /api/resources - Fetching all resources");
        List<ResourceResponseDto> resources = resourceService.getAllResources();
        return ResponseEntity.ok(ApiResponse.success("Resources fetched successfully", resources));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ResourceResponseDto>> getResourceById(@PathVariable String id) {
        log.info("GET /api/resources/{} - Fetching resource by id", id);
        ResourceResponseDto resource = resourceService.getResourceById(id);
        return ResponseEntity.ok(ApiResponse.success("Resource fetched successfully", resource));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ResourceResponseDto>> updateResource(
            @PathVariable String id,
            @Valid @RequestBody ResourceRequestDto requestDto) {

        log.info("PUT /api/resources/{} - Updating resource", id);
        ResourceResponseDto updated = resourceService.updateResource(id, requestDto);
        return ResponseEntity.ok(ApiResponse.success("Resource updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteResource(@PathVariable String id) {
        log.info("DELETE /api/resources/{} - Deleting resource", id);
        resourceService.deleteResource(id);
        return ResponseEntity.ok(ApiResponse.success("Resource deleted successfully", null));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<ResourceResponseDto>>> searchResources(
            @RequestParam(required = false) ResourceType type,
            @RequestParam(required = false) Integer capacity,
            @RequestParam(required = false) String location) {

        log.info("GET /api/resources/search - type={}, capacity={}, location={}", type, capacity, location);

        if (type != null) {
            List<ResourceResponseDto> results = resourceService.searchByType(type);
            return ResponseEntity.ok(ApiResponse.success("Resources filtered by type: " + type, results));
        }

        if (capacity != null) {
            if (capacity <= 0) {
                return ResponseEntity
                        .badRequest()
                        .body(ApiResponse.error("Capacity filter must be a positive number"));
            }
            List<ResourceResponseDto> results = resourceService.searchByMinCapacity(capacity);
            return ResponseEntity.ok(ApiResponse.success("Resources with capacity >= " + capacity, results));
        }

        if (location != null && !location.isBlank()) {
            List<ResourceResponseDto> results = resourceService.searchByLocation(location);
            return ResponseEntity.ok(ApiResponse.success("Resources in location: " + location, results));
        }

        List<ResourceResponseDto> all = resourceService.getAllResources();
        return ResponseEntity.ok(ApiResponse.success("All resources returned (no filter applied)", all));
    }
}
