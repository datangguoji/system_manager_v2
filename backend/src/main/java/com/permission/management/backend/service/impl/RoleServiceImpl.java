package com.permission.management.backend.service.impl;

import com.permission.management.backend.dto.RoleDTO;
import com.permission.management.backend.entity.Permission;
import com.permission.management.backend.entity.Role;
import com.permission.management.backend.repository.PermissionRepository;
import com.permission.management.backend.repository.RoleRepository;
import com.permission.management.backend.service.RoleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.Date;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class RoleServiceImpl implements RoleService {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PermissionRepository permissionRepository;

    @Override
    public Page<Role> findAll(Pageable pageable) {
        return roleRepository.findAll(pageable);
    }

    @Override
    public java.util.List<Role> findAll() {
        return roleRepository.findAll();
    }

    @Override
    public Role findById(Long id) {
        return roleRepository.findById(id).orElseThrow(() -> new RuntimeException("Role not found"));
    }

    @Override
    @Transactional
    public Role save(RoleDTO roleDTO) {
        Role role;
        if (roleDTO.getId() != null) {
            role = findById(roleDTO.getId());
        } else {
            role = new Role();
            role.setCreateTime(new Date());
            if (roleRepository.existsByName(roleDTO.getName())) {
                throw new RuntimeException("Role name already exists");
            }
            if (roleRepository.existsByCode(roleDTO.getCode())) {
                throw new RuntimeException("Role code already exists");
            }
        }
        role.setName(roleDTO.getName());
        role.setCode(roleDTO.getCode());
        role.setDescription(roleDTO.getDescription());
        role.setSort(roleDTO.getSort());
        role.setUpdateTime(new Date());

        // 设置权限
        if (roleDTO.getPermissionIds() != null && !roleDTO.getPermissionIds().isEmpty()) {
            Set<Permission> permissions = permissionRepository.findAllById(roleDTO.getPermissionIds()).stream().collect(Collectors.toSet());
            role.setPermissions(permissions);
        } else {
            role.setPermissions(Collections.emptySet());
        }

        return roleRepository.save(role);
    }

    @Override
    @Transactional
    public void deleteById(Long id) {
        roleRepository.deleteById(id);
    }

}