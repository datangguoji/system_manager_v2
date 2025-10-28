package com.permission.management.backend.service.impl;

import com.permission.management.backend.dto.PermissionDTO;
import com.permission.management.backend.entity.Permission;
import com.permission.management.backend.repository.PermissionRepository;
import com.permission.management.backend.service.PermissionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class PermissionServiceImpl implements PermissionService {

    @Autowired
    private PermissionRepository permissionRepository;

    @Override
    public Page<Permission> findAll(Pageable pageable) {
        return permissionRepository.findAll(pageable);
    }

    @Override
    public List<Permission> findAll() {
        return permissionRepository.findAll();
    }

    @Override
    public Permission findById(Long id) {
        return permissionRepository.findById(id).orElseThrow(() -> new RuntimeException("Permission not found"));
    }

    @Override
    @Transactional
    public Permission save(PermissionDTO permissionDTO) {
        Permission permission;
        if (permissionDTO.getId() != null) {
            permission = findById(permissionDTO.getId());
        } else {
            permission = new Permission();
            permission.setCreateTime(new Date());
            if (permissionRepository.existsByCode(permissionDTO.getCode())) {
                throw new RuntimeException("Permission code already exists");
            }
        }
        permission.setName(permissionDTO.getName());
        permission.setCode(permissionDTO.getCode());
        permission.setType(permissionDTO.getType());
        permission.setPath(permissionDTO.getPath());
        permission.setComponent(permissionDTO.getComponent());
        permission.setIcon(permissionDTO.getIcon());
        permission.setParentId(permissionDTO.getParentId());
        permission.setSort(permissionDTO.getSort());
        permission.setStatus(permissionDTO.getStatus());
        permission.setUpdateTime(new Date());

        return permissionRepository.save(permission);
    }

    @Override
    @Transactional
    public void deleteById(Long id) {
        // 检查是否有子权限
        List<Permission> children = findByParentId(id);
        if (!children.isEmpty()) {
            throw new RuntimeException("Cannot delete permission with children");
        }
        permissionRepository.deleteById(id);
    }

    @Override
    public List<Permission> findByParentId(Long parentId) {
        return permissionRepository.findByParentId(parentId);
    }

    @Override
    public List<Permission> findByType(Integer type) {
        return permissionRepository.findByType(type);
    }

    @Override
    public List<Map<String, Object>> getPermissionTree() {
        List<Permission> permissions = findAll();
        
        // 构建权限树
        Map<Long, Map<String, Object>> nodeMap = new HashMap<>();
        List<Map<String, Object>> rootNodes = new ArrayList<>();

        // 先创建所有节点
        for (Permission permission : permissions) {
            Map<String, Object> node = new HashMap<>();
            node.put("key", permission.getId().toString());
            node.put("title", permission.getName());
            node.put("value", permission.getId());
            node.put("children", new ArrayList<>());
            nodeMap.put(permission.getId(), node);
        }

        // 构建树结构
        for (Permission permission : permissions) {
            Map<String, Object> node = nodeMap.get(permission.getId());
            if (permission.getParentId() == null || permission.getParentId() == 0) {
                rootNodes.add(node);
            } else {
                Map<String, Object> parentNode = nodeMap.get(permission.getParentId());
                if (parentNode != null) {
                    ((List<Map<String, Object>>) parentNode.get("children")).add(node);
                }
            }
        }

        return rootNodes;
    }

}