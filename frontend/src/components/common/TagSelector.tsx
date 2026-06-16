import { useEffect, useState } from 'react';
import { Button, Form, Input, Modal, Select, Space, Tag, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useTagStore } from '../../stores/tagStore';
import { useAuth } from '../../hooks/useAuth';
import { TAG_COLORS } from '../../constants/tag';

interface TagSelectorProps {
  value?: number[];
  onChange?: (value: number[]) => void;
  placeholder?: string;
  style?: React.CSSProperties;
}

export function TagSelector({ value, onChange, placeholder = '选择标签', style }: TagSelectorProps) {
  const tags = useTagStore((state) => state.tags);
  const loadTags = useTagStore((state) => state.load);
  const addTag = useTagStore((state) => state.add);
  const { token } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    if (token && tags.length === 0) {
      void loadTags();
    }
  }, [loadTags, tags.length, token]);

  const handleCreate = async (values: { name: string; color: string }) => {
    try {
      await addTag(values);
      message.success('标签创建成功');
      setModalOpen(false);
      form.resetFields();
    } catch (error: any) {
      message.error(error.response?.data?.message || '创建标签失败');
    }
  };

  const tagRender = (props: any) => {
    const { label, value: tagValue, closable, onClose } = props;
    const tag = tags.find((t) => t.id === tagValue);
    return (
      <Tag color={tag?.color || 'blue'} closable={closable} onClose={onClose} style={{ marginRight: 3 }}>
        {label}
      </Tag>
    );
  };

  const handleChange = (val: number[]) => {
    const filtered = val.filter((v) => v !== '__create__' as any);
    onChange?.(filtered);
  };

  const handleDropdownVisibleChange = (open: boolean) => {
    if (!open) {
      // 当关闭下拉时，清除可能存在的 __create__ 临时值
    }
  };

  return (
    <>
      <Select
        mode="multiple"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onDropdownVisibleChange={handleDropdownVisibleChange}
        style={{ width: '100%', ...style }}
        tagRender={tagRender}
        options={tags.map((tag) => ({ value: tag.id, label: tag.name }))}
        filterOption={(input, option) =>
          (option?.label as string)?.toLowerCase().includes(input.toLowerCase())
        }
        dropdownRender={(menu) => (
          <>
            {menu}
            <div
              style={{ padding: '8px', cursor: 'pointer', borderTop: '1px solid #f0f0f0' }}
              onClick={() => setModalOpen(true)}
              onMouseDown={(e) => e.preventDefault()}
            >
              <Space>
                <PlusOutlined /> 新建标签
              </Space>
            </div>
          </>
        )}
      />
      <Modal
        title="新建标签"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleCreate}>
          <Form.Item
            name="name"
            label="标签名称"
            rules={[{ required: true, message: '请输入标签名称' }]}
          >
            <Input placeholder="输入标签名称" maxLength={32} />
          </Form.Item>
          <Form.Item name="color" label="标签颜色" initialValue="blue" rules={[{ required: true }]}>
            <Select
              options={TAG_COLORS.map((color) => ({
                value: color,
                label: <Tag color={color}>{color}</Tag>
              }))}
              optionLabelProp="value"
            />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              创建
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
