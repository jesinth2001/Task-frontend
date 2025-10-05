import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import "./style.css";
import "../common/style/common.css";
import { Input, Radio } from "antd";
import { TableOutlined, AppstoreOutlined } from "@ant-design/icons";
import AppTable from "../common/AppTable"; // Using AppTable
import AppButton from "../common/AppButton";
import { useDispatch, useSelector } from "react-redux";
import { createTask, fetchTasks } from "../../store/slices/taskSlice";
import AppLoader from "../common/AppLoader";
import { showAlert } from "../../utility/toast";
import TaskModal from "./TaskModal";

const { Search } = Input;

const TaskManagement = () => {
  const dispatch = useDispatch();
  const [view, setView] = useState("table");
  const [query, setQuery] = useState("");
  const { tasks, loading, error } = useSelector((state) => state.tasks);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  useEffect(() => {
    if (error) showAlert("error", "Something went wrong, try again!");
  }, [error]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreateTask = () => setIsModalOpen(true);

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSubmitTask = (values) => {
    const newTask = { ...values, id: Date.now(), status: "pending" };
    dispatch(createTask(newTask));
    showAlert("success", "Task created successfully!");
    handleCloseModal();
  };

  return (
    <div className="task-management-container">
      <Header username={user?.name || "Guest"} />
      <div className="tasks-list-container wrapper-container">
        <div className="tasks-list-main">
          <div className="tasks-list-header">
            <h2>Tasks</h2>
            <div className="tasks-list-options">
              <Search
                className="search"
                placeholder="Search tasks"
                allowClear
                style={{ width: 220 }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <AppButton
                className={"create-btn"}
                value={"Create Task"}
                onClick={handleCreateTask}
              />
            </div>
          </div>
          <div className="view">
            <Radio.Group
              value={view}
              onChange={(e) => setView(e.target.value)}
              optionType="button"
            >
              <Radio.Button value="table">
                <TableOutlined /> Table
              </Radio.Button>
              <Radio.Button value="grid">
                <AppstoreOutlined /> Grid
              </Radio.Button>
            </Radio.Group>
          </div>
        </div>
        <div className="tasks-list-content">
          {loading ? (
            <AppLoader />
          ) : view === "table" ? (
            <AppTable query={query} />
          ) : (
            <h1>Grid view in progress</h1>
            // <AppGrid query={query} />
          )}
        </div>
      </div>
      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitTask}
      />
    </div>
  );
};

export default TaskManagement;
