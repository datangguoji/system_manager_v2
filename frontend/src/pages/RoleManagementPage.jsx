import React, { useState, useEffect } from 'react'
import { Button, Space, Typography, Table, Modal, Form, Input, Select, message, Tree } from 'antd'
import { roleService, permissionService } from '../api/permissionService'

const { Title } = Typography
const { Option } = Select

const RoleManagementPage = () => {
  const [roles, setRoles] = useState([])
  const [permissions, setPermissions] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentRole, setCurrentRole] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()

  // 加载角色数据
  const loadRoles = async () => {
    try {
      setLoading(true)
      const response = await roleService.getAllRoles()
      // 从响应对象中提取data字段，这是实际的角色数组
      const roleData = response && response.data ? response.data : []
      setRoles(Array.isArray(roleData) ? roleData : [])
    } catch (error) {
      console.error('加载角色数据失败:', error)
      message.error('加载角色数据失败，请稍后重试')
      // 如果后端接口暂时不可用，使用模拟数据
      if (!roles || roles.length === 0) {
        setRoles([
          { id: 1, name: '超级管理员', code: 'admin', permissionIds: [1, 2, 3, 4, 5] },
          { id: 2, name: '普通管理员', code: 'normal', permissionIds: [1, 2, 3, 4] },
        ])
      }
    } finally {
      setLoading(false)
    }
  }

  // 加载权限数据
  const loadPermissions = async () => {
    try {
      const response = await permissionService.getAllResources()
      // 从响应对象中提取data字段，这是实际的权限数组
      const permissionData = response && response.data ? response.data : []
      setPermissions(Array.isArray(permissionData) ? permissionData : [])
    } catch (error) {
      console.error('加载权限数据失败:', error)
      // 如果后端接口暂时不可用，使用模拟数据
      if (!permissions || permissions.length === 0) {
        setPermissions([
          { id: 1, name: '用户管理', code: 'user:manage', type: 'menu', parentId: 0 },
          { id: 2, name: '角色管理', code: 'role:manage', type: 'menu', parentId: 0 },
          { id: 3, name: '权限管理', code: 'permission:manage', type: 'menu', parentId: 0 },
          { id: 4, name: '用户列表', code: 'user:list', type: 'button', parentId: 1 },
          { id: 5, name: '添加用户', code: 'user:add', type: 'button', parentId: 1 },
        ])
      }
    }
  }

  // 组件挂载时加载数据
  useEffect(() => {
    loadRoles()
    loadPermissions()
  }, [])

  // 构建权限树
  const buildPermissionTree = () => {
    const menuPermissions = permissions.filter(p => p.type === 'menu')
    const buttonPermissions = permissions.filter(p => p.type === 'button')
    
    const tree = menuPermissions.map(menu => {
      const children = buttonPermissions
        .filter(button => button.parentId === menu.id)
        .map(button => ({
          key: button.id.toString(),
          title: button.name,
          value: button.id
        }))
      
      return {
        key: menu.id.toString(),
        title: menu.name,
        value: menu.id,
        children
      }
    })
    
    return tree
  }

  const showModal = (role = null) => {
    setCurrentRole(role)
    form.setFieldsValue({
      ...role,
      permissionIds: role?.permissionIds || []
    })
    setIsModalOpen(true)
  }

  const handleCancel = () => {
    setIsModalOpen(false)
    setCurrentRole(null)
    form.resetFields()
  }

  const handleOk = async (values) => {
    try {
      setLoading(true)
      if (currentRole) {
        // 编辑模式
        await roleService.updateRole(currentRole.id, values)
        message.success('更新角色成功')
      } else {
        // 添加模式
        await roleService.addRole(values)
        message.success('添加角色成功')
      }
      // 重新加载数据
      await loadRoles()
      handleCancel()
    } catch (error) {
      console.error('保存角色失败:', error)
      message.error(currentRole ? '更新角色失败' : '添加角色失败')
      // 如果API调用失败，模拟更新本地数据
      if (currentRole) {
        setRoles(roles.map(r => r.id === currentRole.id ? { ...r, ...values } : r))
      } else {
        const newRole = { ...values, id: Date.now() }
        setRoles([...roles, newRole])
      }
      handleCancel()
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个角色吗？',
      async onOk() {
        try {
          setLoading(true)
          await roleService.deleteRole(id)
          message.success('删除角色成功')
          // 重新加载数据
          await loadRoles()
        } catch (error) {
          console.error('删除角色失败:', error)
          message.error('删除角色失败')
          // 如果API调用失败，模拟更新本地数据
          setRoles(roles.filter(r => r.id !== id))
        } finally {
          setLoading(false)
        }
      }
    })
  }

  const columns = [
    { title: '角色名称', dataIndex: 'name', key: 'name' },
    { title: '角色编码', dataIndex: 'code', key: 'code' },
    { title: '权限数量', key: 'permissionCount', render: (_, record) => record.permissionIds?.length || 0 },
    { title: '操作', key: 'action', render: (_, record) => (
      <Space size="middle">
        <Button type="link" onClick={() => showModal(record)}>编辑</Button>
        <Button type="link" danger onClick={() => handleDelete(record.id)}>删除</Button>
      </Space>
    )}
  ]

  return (
    <div>
      <Space style={{ marginBottom: 20 }}>
        <Title level={4}>角色管理</Title>
        <Button type="primary" onClick={() => showModal()}>添加角色</Button>
      </Space>
      <Table columns={columns} dataSource={roles} rowKey="id" loading={loading} />
      
      <Modal
        title={currentRole ? "编辑角色" : "添加角色"}
        open={isModalOpen}
        onOk={() => form.submit()}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={handleOk}
        >
          <Form.Item name="name" label="角色名称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="code" label="角色编码" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="permissionIds" label="权限分配" rules={[{ required: true }]}>
            <Tree
              checkable
              selectable={false}
              treeData={buildPermissionTree()}
              fieldNames={{
                children: 'children',
                title: 'title',
                key: 'key'
              }}
              onChange={(checkedKeys) => {
                form.setFieldsValue({
                  permissionIds: checkedKeys.checked
                })
              }}
            />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">保存</Button>
              <Button onClick={handleCancel}>取消</Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default RoleManagementPage
