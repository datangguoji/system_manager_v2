# 权限管理系统

一套完整的权限管理系统，采用前后端分离架构。

## 技术栈

### 前端
- React 18
- Ant Design 5
- React Router 6
- Axios
- Vite

### 后端
- Spring Boot 2.7.15
- Spring Security
- Spring Data JPA
- MySQL
- MyBatis Plus
- JWT

## 项目结构

```
case2/
├── frontend/         # 前端项目
│   ├── public/       # 静态资源
│   ├── src/          # 源代码
│   │   ├── components/ # 组件
│   │   ├── pages/    # 页面
│   │   ├── App.jsx   # 主应用组件
│   │   ├── main.jsx  # 入口文件
│   │   └── index.css # 全局样式
│   ├── index.html    # HTML入口
│   ├── package.json  # 项目配置
│   └── vite.config.js # Vite配置
├── backend/          # 后端项目
│   ├── src/main/java/com/permission/management/backend/
│   │   ├── controller/  # 控制器
│   │   ├── service/     # 服务层
│   │   ├── repository/  # 数据访问层
│   │   ├── entity/      # 实体类
│   │   ├── dto/         # 数据传输对象
│   │   ├── config/      # 配置类
│   │   └── exception/   # 异常处理
│   ├── src/main/resources/
│   │   └── application.properties # Spring配置
│   └── pom.xml         # Maven配置
└── README.md          # 项目说明
```

## 功能模块

1. **权限资源管理**
   - 添加、编辑、删除权限资源
   - 支持菜单、按钮、API三种类型的权限

2. **管理员用户管理**
   - 添加、编辑、删除管理员用户
   - 用户状态管理

3. **角色管理**
   - 添加、编辑、删除角色
   - 角色描述管理

4. **权限资源与角色绑定**
   - 树状结构展示权限资源
   - 为角色分配权限

5. **角色与用户绑定**
   - 为用户分配角色
   - 批量操作支持

6. **权限验证**
   - 验证用户拥有的权限
   - 权限码展示

## 运行指南

### 前端运行

1. 进入frontend目录
```bash
cd frontend
```

2. 安装依赖
```bash
npm install
```

3. 启动开发服务器
```bash
npm run dev
```

4. 访问 http://localhost:3000

### 后端运行

1. 确保MySQL数据库已启动，创建数据库 `permission_management`

2. 修改 `application.properties` 中的数据库配置
```properties
spring.datasource.username=root
spring.datasource.password=root
```

3. 进入backend目录，使用Maven构建项目
```bash
cd backend
mvn clean install
```

4. 运行Spring Boot应用
```bash
mvn spring-boot:run
```

5. 后端服务将在 http://localhost:8080 启动

## API文档

后端提供以下主要API：

### 用户管理
- GET /api/users - 获取用户列表
- POST /api/users - 创建用户
- PUT /api/users/{id} - 更新用户
- DELETE /api/users/{id} - 删除用户
- GET /api/users/{id}/permissions - 获取用户权限

### 角色管理
- GET /api/roles - 获取角色列表
- POST /api/roles - 创建角色
- PUT /api/roles/{id} - 更新角色
- DELETE /api/roles/{id} - 删除角色

### 权限管理
- GET /api/permissions - 获取权限列表
- GET /api/permissions/tree - 获取权限树
- POST /api/permissions - 创建权限
- PUT /api/permissions/{id} - 更新权限
- DELETE /api/permissions/{id} - 删除权限

## 注意事项

1. 数据库配置需要根据实际环境修改
2. 生产环境需要配置JWT密钥和密码加密密钥
3. 前端的API代理配置在vite.config.js中已设置，指向后端服务

## 项目特点

1. 完整的RBAC权限模型
2. 前后端分离架构，易于部署和维护
3. 响应式设计，支持各种设备
4. 完善的错误处理和日志记录
5. 安全的密码加密和权限验证机制