package com.smartcampus.modules.identity.dto;

import com.smartcampus.modules.identity.domain.UserRole;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UserRoleUpdateDto {
    @NotNull
    private UserRole role;
}
