package com.smartcampus.modules.identity.service;

import com.smartcampus.modules.identity.domain.AppUser;
import com.smartcampus.modules.identity.dto.UserCreateDto;
import com.smartcampus.modules.identity.dto.UserRoleUpdateDto;

import java.util.List;

public interface IdentityService {
    AppUser createUser(UserCreateDto dto);

    List<AppUser> getUsers();

    AppUser updateRole(String userId, UserRoleUpdateDto dto);

    AppUser deactivateUser(String userId);
}
