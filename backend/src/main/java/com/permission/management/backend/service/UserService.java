package com.permission.management.backend.service;

import com.permission.management.backend.dto.UserDTO;
import com.permission.management.backend.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface UserService {

    Page<User> findAll(Pageable pageable);

    User findById(Long id);

    User save(UserDTO userDTO);

    void deleteById(Long id);

    User findByUsername(String username);

    List<String> getUserPermissions(Long userId);

    boolean validateUserPermission(Long userId, String permissionCode);

}