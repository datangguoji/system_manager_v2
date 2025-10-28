import React, { useState, useEffect } from 'react'
import { Button, Space, Typography, Table, Modal, Form, Select, Input, message } from 'antd'
import { adminUserService, roleService } from '../api/permissionService'

const { Title } = Typography
const { Option } = Select
const { Password } = Input

const AdminUserPage = () => {
  const [users, setUsers] = useState([])
  const [roles, setRoles] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()

  // 加载用户数据
  const loadUsers = async () => {
    try {
      setLoading(true)
      const response = await adminUserService.getAllUsers()
      // 从响应对象中提取data字段，这是实际的用户数组
      const userData = response && response.data ? response.data : []
      setUsers(Array.isArray(userData) ? userData : [])
    } catch (error) {
      console.error('加载用户数据失败:', error)
      message.error('加载用户数据失败，请稍后重试')
      // 如果后端接口暂时不可用，使用模拟数据
      if (!users || users.length === 0) {
        setUsers([
          { id: 1, username: 'admin', nickname: '管理员', roleIds: [1] },
          { id: 2, username: 'test', nickname: '测试用户', roleIds: [2] },
        ])
      }
    } finally {
      setLoading(false)
    }
  }

  // 加载角色数据
  const loadRoles = async () => {
    try {
      const response = await roleService.getAllRoles()
      // 从响应对象中提取data字段，这是实际的角色数组
      const roleData = response && response.data ? response.data : []
      setRoles(Array.isArray(roleData) ? roleData : [])
    } catch (error) {
      console.error('加载角色数据失败:', error)
      // 如果后端接口暂时不可用，使用模拟数据
      if (!roles || roles.length === 0) {
        setRoles([
          { id: 1, name: '超级管理员', code: 'admin' },
          { id: 2, name: '普通管理员', code: 'normal' },
        ])
      }
    }
  }

  // 组件挂载时加载数据
  useEffect(() => {
    loadUsers()
    loadRoles()
  }, [])

  const showModal = (user = null) => {
    setCurrentUser(user)
    form.setFieldsValue({
      ...user,
      password: '' // 编辑时不显示密码
    })
    setIsModalOpen(true)
  }

  const handleCancel = () => {
    setIsModalOpen(false)
    setCurrentUser(null)
    form.resetFields()
  }

  const handleOk = async (values) => {
    try {
      setLoading(true)
      if (currentUser) {
        // 编辑模式，不更新密码时删除password字段
        if (!values.password) {
          delete values.password
        }
        await adminUserService.updateUser(currentUser.id, values)
        message.success('更新用户成功')
      } else {
        // 添加模式
        await adminUserService.addUser(values)
        message.success('添加用户成功')
      }
      // 重新加载数据
      await loadUsers()
      handleCancel()
    } catch (error) {
      console.error('保存用户失败:', error)
      message.error(currentUser ? '更新用户失败' : '添加用户失败')
      // 如果API调用失败，模拟更新本地数据
      if (currentUser) {
        setUsers(users.map(u => u.id === currentUser.id ? { ...u, ...values } : u))
      } else {
        const newUser = { ...values, id: Date.now() }
        setUsers([...users, newUser])
      }
      handleCancel()
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个用户吗？',
      async onOk() {
        try {
          setLoading(true)
          await adminUserService.deleteUser(id)
          message.success('删除用户成功')
          // 重新加载数据
          await loadUsers()
        } catch (error) {
          console.error('删除用户失败:', error)
          message.error('删除用户失败')
          // 如果API调用失败，模拟更新本地数据
          setUsers(users.filter(u => u.id !== id))
        } finally {
          setLoading(false)
        }
      }
    })
  }

  const getUserRoles = (roleIds) => {
    return roles
      .filter(role => roleIds?.includes(role.id))
      .map(role => role.name)
      .join(', ')
  }

  const columns = [
    { title: '用户名', dataIndex: 'username', key: 'username' },
    { title: '昵称', dataIndex: 'nickname', key: 'nickname' },
    { title: '角色', key: 'roles', render: (_, record) => getUserRoles(record.roleIds) },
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
        <Title level={4}>用户管理</Title>
        <Button type="primary" onClick={() => showModal()}>添加用户</Button>
      </Space>
      <Table columns={columns} dataSource={users} rowKey="id" loading={loading} />
      
      <Modal
        title={currentUser ? "编辑用户" : "添加用户"}
        open={isModalOpen}
        onOk={() => {}} // 这里应该绑定表单的提交方法
        onCancel={handleCancel}
        footer={null}
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={handleOk}
        >
          <Form.Item name="username" label="用户名" rules={[{ required: true }]}>
            <Input disabled={!!currentUser} />
          </Form.Item>
          {currentUser ? (
            <Form.Item name="password" label="密码（不填则不修改）">
              <Password placeholder="不填则不修改密码" />
            </Form.Item>
          ) : (
            <Form.Item name="password" label="密码" rules={[{ required: true }]}>
              <Password />
            </Form.Item>
          )}
          <Form.Item name="nickname" label="昵称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="roleIds" label="角色" rules={[{ required: true }]}>
            <Select mode="multiple" placeholder="选择角色">
              {roles.map(role => (
                <Option key={role.id} value={role.id}>{role.name}</Option>
              ))}
            </Select>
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

export default AdminUserPage
