import React, { useState, useEffect } from 'react'
import { Button, Space, Typography, Table, Modal, Form, Input, Select, message } from 'antd'
import { permissionService } from '../api/permissionService'

const { Title } = Typography
const { Option } = Select

const PermissionResourcePage = () => {
  const [resources, setResources] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentResource, setCurrentResource] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()

  // 加载权限资源数据
  const loadResources = async () => {
    try {
      setLoading(true)
      const response = await permissionService.getAllResources()
      // 从响应对象中提取data字段，这是实际的资源数组
      const resourceData = response && response.data ? response.data : []
      setResources(Array.isArray(resourceData) ? resourceData : [])
    } catch (error) {
      console.error('加载权限资源失败:', error)
      message.error('加载权限资源失败，请稍后重试')
      // 如果后端接口暂时不可用，使用模拟数据
      if (!resources || resources.length === 0) {
        setResources([
          { id: 1, name: '用户管理', code: 'user:manage', type: 'menu', parentId: 0 },
          { id: 2, name: '角色管理', code: 'role:manage', type: 'menu', parentId: 0 },
          { id: 3, name: '权限管理', code: 'permission:manage', type: 'menu', parentId: 0 },
          { id: 4, name: '用户列表', code: 'user:list', type: 'button', parentId: 1 },
          { id: 5, name: '添加用户', code: 'user:add', type: 'button', parentId: 1 },
        ])
      }
    } finally {
      setLoading(false)
    }
  }

  // 组件挂载时加载数据
  useEffect(() => {
    loadResources()
  }, [])

  const showModal = (resource = null) => {
    setCurrentResource(resource)
    form.setFieldsValue(resource || { parentId: 0 })
    setIsModalOpen(true)
  }

  const handleCancel = () => {
    setIsModalOpen(false)
    setCurrentResource(null)
    form.resetFields()
  }

  const handleOk = async (values) => {
    try {
      setLoading(true)
      if (currentResource) {
        // 编辑模式
        await permissionService.updateResource(currentResource.id, values)
        message.success('更新权限资源成功')
      } else {
        // 添加模式
        await permissionService.addResource(values)
        message.success('添加权限资源成功')
      }
      // 重新加载数据
      await loadResources()
      handleCancel()
    } catch (error) {
      console.error('保存权限资源失败:', error)
      message.error(currentResource ? '更新权限资源失败' : '添加权限资源失败')
      // 如果API调用失败，模拟更新本地数据
      if (currentResource) {
        setResources(resources.map(r => r.id === currentResource.id ? { ...r, ...values } : r))
      } else {
        const newResource = { ...values, id: Date.now() }
        setResources([...resources, newResource])
      }
      handleCancel()
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个权限资源吗？',
      async onOk() {
        try {
          setLoading(true)
          await permissionService.deleteResource(id)
          message.success('删除权限资源成功')
          // 重新加载数据
          await loadResources()
        } catch (error) {
          console.error('删除权限资源失败:', error)
          message.error('删除权限资源失败')
          // 如果API调用失败，模拟更新本地数据
          setResources(resources.filter(r => r.id !== id))
        } finally {
          setLoading(false)
        }
      }
    })
  }

  const columns = [
    { title: '名称', dataIndex: 'name', key: 'name' },
    { title: '权限码', dataIndex: 'code', key: 'code' },
    { title: '类型', dataIndex: 'type', key: 'type' },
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
        <Title level={4}>权限资源管理</Title>
        <Button type="primary" onClick={() => showModal()}>添加权限资源</Button>
      </Space>
      <Table columns={columns} dataSource={resources} rowKey="id" loading={loading} />
      
      <Modal
        title={currentResource ? "编辑权限资源" : "添加权限资源"}
        open={isModalOpen}
        onOk={() => form.submit()}
        onCancel={handleCancel}
        footer={null}
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={handleOk}
        >
          <Form.Item name="name" label="名称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="code" label="权限码" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="type" label="类型" rules={[{ required: true }]}>
            <Select>
              <Option value="menu">菜单</Option>
              <Option value="button">按钮</Option>
              <Option value="api">API</Option>
            </Select>
          </Form.Item>
          <Form.Item name="parentId" label="父级资源">
            <Select placeholder="选择父级资源">
              <Option value={0}>顶级资源</Option>
              {resources.filter(r => r.type === 'menu').map(r => (
                <Option key={r.id} value={r.id}>{r.name}</Option>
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

export default PermissionResourcePage
