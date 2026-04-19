package com.smartcampus.modules.identity.web;

import com.smartcampus.common.api.ApiResponse;
import com.smartcampus.modules.identity.domain.AppUser;
import com.smartcampus.modules.identity.dto.UserCreateDto;
import com.smartcampus.modules.identity.dto.UserRoleUpdateDto;
import com.smartcampus.modules.identity.service.IdentityService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/identity/users")
@RequiredArgsConstructor
public class IdentityController {

    private final IdentityService identityService;

    @PostMapping
    public ResponseEntity<ApiResponse<AppUser>> createUser(@Valid @RequestBody UserCreateDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("User created", identityService.createUser(dto)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<AppUser>>> listUsers() {
        return ResponseEntity.ok(ApiResponse.success("Users", identityService.getUsers()));
    }

    @PatchMapping("/{userId}/role")
    public ResponseEntity<ApiResponse<AppUser>> updateRole(
            @PathVariable String userId,
            @Valid @RequestBody UserRoleUpdateDto dto) {
        return ResponseEntity.ok(ApiResponse.success("Role updated", identityService.updateRole(userId, dto)));
    }

    @PatchMapping("/{userId}/deactivate")
    public ResponseEntity<ApiResponse<AppUser>> deactivate(@PathVariable String userId) {
        return ResponseEntity.ok(ApiResponse.success("User deactivated", identityService.deactivateUser(userId)));
    }
}
