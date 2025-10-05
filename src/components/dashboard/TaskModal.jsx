import React, { useState, useEffect } from "react";
import { Modal, Input, Form } from "antd";

const TaskModal = ({ isOpen, onClose, onSubmit }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (!isOpen) form.resetFields();
  }, [isOpen, form]);

  const handleOk = () => {
    form.validateFields()
      .then((values) => {
        onSubmit(values);
        form.resetFields();
      })
      .catch((info) => console.log("Validate Failed:", info));
  };

  return (
    <Modal
      title="Create Task"
      open={isOpen}
      onOk={handleOk}
      onCancel={onClose}
      okText="Create"
    >
      <Form form={form} layout="vertical" name="taskForm">
        <Form.Item
          name="title"
          label="Task Title"
          rules={[
            { required: true, message: "Please enter task title" },
            { max: 200, message: "Title cannot exceed 200 characters" },
          ]}
        >
          <Input placeholder="Enter task title" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskModal;
