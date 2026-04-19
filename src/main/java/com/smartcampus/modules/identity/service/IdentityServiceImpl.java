package com.smartcampus.modules.identity.service;

import com.smartcampus.common.exception.BusinessValidationException;
import com.smartcampus.modules.identity.domain.AppUser;
import com.smartcampus.modules.identity.dto.UserCreateDto;
import com.smartcampus.modules.identity.dto.UserRoleUpdateDto;
import com.smartcampus.modules.identity.persistence.AppUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IdentityServiceImpl implements IdentityService {

    private final AppUserRepository appUserRepository;

    @Override
    public AppUser createUser(UserCreateDto dto) {
        appUserRepository.findByEmail(dto.getEmail()).ifPresent(existing -> {
            throw new BusinessValidationException("Email already registered: " + dto.getEmail());
        });
        AppUser user = AppUser.builder()
                .email(dto.getEmail())
                .displayName(dto.getDisplayName())
                .role(dto.getRole())
                .active(true)
                .build();
        return appUserRepository.save(user);
    }

    @Override
    public List<AppUser> getUsers() {
        return appUserRepository.findAll();
    }

    @Override
    public AppUser updateRole(String userId, UserRoleUpdateDto dto) {
        AppUser user = appUserRepository.findById(userId)
                .orElseThrow(() -> new BusinessValidationException("User not found: " + userId));
        user.setRole(dto.getRole());
        return appUserRepository.save(user);
    }

    @Override
    public AppUser deactivateUser(String userId) {
        AppUser user = appUserRepository.findById(userId)
                .orElseThrow(() -> new BusinessValidationException("User not found: " + userId));
        user.setActive(false);
        return appUserRepository.save(user);
    }
}
