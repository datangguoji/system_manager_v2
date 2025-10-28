package com.permission.management.backend.service;

import com.permission.management.backend.dto.RoleDTO;
import com.permission.management.backend.entity.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface RoleService {

    Page<Role> findAll(Pageable pageable);

    List<Role> findAll();

    Role findById(Long id);

    Role save(RoleDTO roleDTO);

    void deleteById(Long id);

}