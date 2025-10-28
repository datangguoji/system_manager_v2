package com.permission.management.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class RoleDTO {

    private Long id;
    private String name;
    private String code;
    private String description;
    private Integer sort;
    private List<Long> permissionIds;

}