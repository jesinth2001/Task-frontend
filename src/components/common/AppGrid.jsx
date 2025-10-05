import React from "react";
import { Card, Row, Col } from "antd";
import AppButton from "../common/AppButton";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useSelector, useDispatch } from "react-redux";
import { deleteUser } from "../../store/slices/userSlice";
import "./style/common.css";
import { showAlert } from "../../utility/toast";

const AppGrid = ({query,handleEdit}) => {
    const users = useSelector(state => state.users.users);
    const dispatch = useDispatch();

    const handleDelete = (id) => {
        dispatch(deleteUser(id));
         showAlert('success', 'User Deleted Successfully!');
    };

    const filteredUsers = users.filter(
        user =>
            (user.first_name || "").toLowerCase().includes(query.toLowerCase()) ||
            (user.last_name || "").toLowerCase().includes(query.toLowerCase())

    );

    return (
        <div className="grid">
            <Row gutter={[16, 16]}>
                {filteredUsers.map(user => (
                    <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
                        <Card
                            className="grid-card"
                            hoverable
                            style={{ textAlign: "center", borderRadius: 8 }}
                        >
                            <div>
                                <img
                                    src={user.avatar || `https://i.pravatar.cc/100?img=${user.id}`}
                                    alt={user.first_name}
                                    className="user-avatar"
                                />
                                <div className="grid-actions">
                                    <AppButton
                                        icon={<EditOutlined />}
                                        className="edit-btn"
                                        onClick={() => handleEdit(user)}
                                    />
                                    <AppButton
                                        icon={<DeleteOutlined />}
                                        className="delete-btn"
                                        onClick={() => handleDelete(user.id)}
                                    />
                                </div>
                            </div>
                            <h3>{user.first_name} {user.last_name}</h3>
                            <p>{user.email}</p>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default AppGrid;
