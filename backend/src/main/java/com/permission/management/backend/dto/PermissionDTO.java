package com.permission.management.backend.dto;

import lombok.Data;

@Data
public class PermissionDTO {

    private Long id;
    private String name;
    private String code;
    private Integer type;
    private String path;
    private String component;
    private String icon;
    private Long parentId;
    private Integer sort;
    private Integer status;

}