package com.permission.management.backend.controller;

import com.permission.management.backend.dto.PermissionDTO;
import com.permission.management.backend.entity.Permission;
import com.permission.management.backend.service.PermissionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/permissions")
public class PermissionController {

    @Autowired
    private PermissionService permissionService;

    @GetMapping
    public Map<String, Object> findAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Permission> permissions = permissionService.findAll(pageable);
        Map<String, Object> result = new HashMap<>();
        result.put("total", permissions.getTotalElements());
        result.put("data", permissions.getContent());
        return result;
    }

    @GetMapping("/list")
    public List<Permission> findAllList() {
        return permissionService.findAll();
    }

    @GetMapping("/tree")
    public List<Map<String, Object>> getPermissionTree() {
        return permissionService.getPermissionTree();
    }

    @GetMapping("/{id}")
    public Permission findById(@PathVariable Long id) {
        return permissionService.findById(id);
    }

    @GetMapping("/parent/{parentId}")
    public List<Permission> findByParentId(@PathVariable Long parentId) {
        return permissionService.findByParentId(parentId);
    }

    @GetMapping("/type/{type}")
    public List<Permission> findByType(@PathVariable Integer type) {
        return permissionService.findByType(type);
    }

    @PostMapping
    public Permission save(@RequestBody PermissionDTO permissionDTO) {
        return permissionService.save(permissionDTO);
    }

    @PutMapping("/{id}")
    public Permission update(@PathVariable Long id, @RequestBody PermissionDTO permissionDTO) {
        permissionDTO.setId(id);
        return permissionService.save(permissionDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable Long id) {
        permissionService.deleteById(id);
    }

}