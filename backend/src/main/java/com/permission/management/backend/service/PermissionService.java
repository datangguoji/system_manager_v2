package com.permission.management.backend.service;

import com.permission.management.backend.dto.PermissionDTO;
import com.permission.management.backend.entity.Permission;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Map;

public interface PermissionService {

    Page<Permission> findAll(Pageable pageable);

    List<Permission> findAll();

    Permission findById(Long id);

    Permission save(PermissionDTO permissionDTO);

    void deleteById(Long id);

    List<Permission> findByParentId(Long parentId);

    List<Permission> findByType(Integer type);

    List<Map<String, Object>> getPermissionTree();

}