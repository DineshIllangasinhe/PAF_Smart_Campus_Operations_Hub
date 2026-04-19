package com.smartcampus.platform.web;

import com.smartcampus.common.api.ApiResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * API discovery and static SPA entry hints.
 */
@RestController
public class RootController {

    @GetMapping("/")
    public ResponseEntity<ApiResponse<Map<String, Object>>> root() {
        Map<String, Object> info = new LinkedHashMap<>();
        info.put("service", "smart-campus-operations-hub");
        info.put("assignment", "IT3030 PAF 2026 — Smart Campus Operations Hub");
        info.put("implementedModules", List.of(
                "A — Facilities & Assets Catalogue",
                "B — Booking Management (baseline)",
                "C — Ticketing (baseline)",
                "D — Notifications (baseline)",
                "E — Identity/Roles (baseline)"
        ));
        info.put("resourcesApi", "/api/resources");
        info.put("reactSpa", "/index.html");
        info.put("searchExamples", Map.of(
                "byType", "/api/resources/search?type=LAB",
                "byCapacity", "/api/resources/search?capacity=50",
                "byLocation", "/api/resources/search?location=Building%20A"
        ));
        return ResponseEntity.ok(ApiResponse.success("Smart Campus Operations API", info));
    }

    @GetMapping("/favicon.ico")
    public ResponseEntity<Void> favicon() {
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
