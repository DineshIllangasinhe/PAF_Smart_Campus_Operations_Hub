package com.smartcampus.modules.identity.dto;

import com.smartcampus.modules.identity.domain.UserRole;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UserCreateDto {
    @NotBlank
    @Email
    private String email;

    @NotBlank
    private String displayName;

    @NotNull
    private UserRole role;
}
