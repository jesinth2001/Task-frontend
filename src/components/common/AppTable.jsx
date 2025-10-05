import React from "react";
import { Table, Switch } from "antd";
import { useSelector, useDispatch } from "react-redux";
import AppButton from "../common/AppButton";
import { deleteTaskAction, updateTaskStatus } from "../../store/slices/taskSlice";
import { showAlert } from "../../utility/toast";

const TaskTable = ({ query }) => {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks);

  const filteredTasks = tasks.filter((task) =>
    (task.title || "").toLowerCase().includes(query.toLowerCase())
  );

  const handleDelete = (id) => {
    dispatch(deleteTaskAction(id));
    showAlert("success", "Task deleted successfully!");
  };

  const handleStatusChange = (taskId, checked) => {
    const newStatus = checked ? "completed" : "pending";
    dispatch(updateTaskStatus({ id: taskId, status: newStatus }));
  };

  const columns = [
    {
      title: "S.No",
      key: "sno",
      align: "center",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status, record) => (
        <Switch
          checked={status === "completed"}
          onChange={(checked) => handleStatusChange(record._id, checked)}
          checkedChildren="Completed"
          unCheckedChildren="Pending"
        />
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <AppButton
          className="delete-btn"
          value="Delete"
          onClick={() => handleDelete(record._id)}
        />
      ),
    },
  ];

  return (
    <Table
      dataSource={filteredTasks}
      columns={columns}
      rowKey="id"
      pagination={{ pageSize: 5 }}
      scroll={{ x: "max-content" }}
    />
  );
};

export default TaskTable;
