package com.amhara.media.service;

import com.amhara.media.entity.User;
import com.amhara.media.entity.Role;
import com.amhara.media.entity.UserStatus;
import com.amhara.media.dto.RegisterDto;
import java.util.List;

public interface UserService {
    List<User> getAllUsers();
    User getUserById(Long id);
    User updateUserRole(Long id, Role role);
    User updateUserStatus(Long id, UserStatus status);
    User createUser(RegisterDto registerDto);
}
