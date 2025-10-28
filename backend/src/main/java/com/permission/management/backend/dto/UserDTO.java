package com.permission.management.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class UserDTO {

    private Long id;
    private String username;
    private String password;
    private String realName;
    private String email;
    private String phone;
    private Integer status;
    private List<Long> roleIds;

}