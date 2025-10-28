package com.permission.management.backend.service.impl;

import com.permission.management.backend.dto.UserDTO;
import com.permission.management.backend.entity.Permission;
import com.permission.management.backend.entity.Role;
import com.permission.management.backend.entity.User;
import com.permission.management.backend.repository.RoleRepository;
import com.permission.management.backend.repository.UserRepository;
import com.permission.management.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public Page<User> findAll(Pageable pageable) {
        return userRepository.findAll(pageable);
    }

    @Override
    public User findById(Long id) {
        return userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Override
    @Transactional
    public User save(UserDTO userDTO) {
        User user;
        if (userDTO.getId() != null) {
            user = findById(userDTO.getId());
            if (userDTO.getPassword() != null && !userDTO.getPassword().isEmpty()) {
                user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
            }
        } else {
            user = new User();
            user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
            user.setCreateTime(new Date());
            if (userRepository.existsByUsername(userDTO.getUsername())) {
                throw new RuntimeException("Username already exists");
            }
        }
        user.setUsername(userDTO.getUsername());
        user.setRealName(userDTO.getRealName());
        user.setEmail(userDTO.getEmail());
        user.setPhone(userDTO.getPhone());
        user.setStatus(userDTO.getStatus());
        user.setUpdateTime(new Date());

        // 设置角色
        if (userDTO.getRoleIds() != null && !userDTO.getRoleIds().isEmpty()) {
            Set<Role> roles = roleRepository.findAllById(userDTO.getRoleIds()).stream().collect(Collectors.toSet());
            user.setRoles(roles);
        } else {
            user.setRoles(Collections.emptySet());
        }

        return userRepository.save(user);
    }

    @Override
    @Transactional
    public void deleteById(Long id) {
        userRepository.deleteById(id);
    }

    @Override
    public User findByUsername(String username) {
        return userRepository.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Override
    public List<String> getUserPermissions(Long userId) {
        User user = findById(userId);
        Set<String> permissionCodes = new HashSet<>();

        for (Role role : user.getRoles()) {
            for (Permission permission : role.getPermissions()) {
                permissionCodes.add(permission.getCode());
            }
        }

        return new ArrayList<>(permissionCodes);
    }

    @Override
    public boolean validateUserPermission(Long userId, String permissionCode) {
        List<String> permissions = getUserPermissions(userId);
        return permissions.contains(permissionCode);
    }

}