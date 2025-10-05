import React, { useState } from "react";
import "./login.css";
import { LockOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";
import { Form, Input } from "antd";
import AppButton from "../common/AppButton";
import { showAlert } from "../../utility/toast";
import { useDispatch } from "react-redux";
import { authRegister } from "../../store/thunks/auth";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
    const [isLoading, setIsLoading] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onFinish = async (values) => {
        setIsLoading(true);
        try {
            const res = await dispatch(authRegister(values)).unwrap();
            showAlert("success", "Signup successful! Please login.");
            navigate("/")
        } catch (err) {
            showAlert("error", err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-form">
                <h2 style={{ textAlign: "center", marginBottom: 20 }}>Sign Up</h2>
                <Form
                    name="signup"
                    layout="vertical"
                    onFinish={onFinish}
                >
                    <Form.Item
                        name="name"
                        rules={[{ required: true, message: "Please enter your name" }]}
                    >
                        <Input
                            className="login-input"
                            prefix={<UserOutlined />}
                            placeholder="Full Name"
                        />
                    </Form.Item>

                    <Form.Item
                        name="email"
                        rules={[
                            { required: true, message: "Please enter your email" },
                            { type: "email", message: "Enter a valid email" },
                        ]}
                    >
                        <Input
                            className="login-input"
                            prefix={<MailOutlined />}
                            placeholder="Email"
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        rules={[
                            { required: true, message: "Please enter your password" },
                            { min: 6, message: "Password must be at least 6 characters" },
                        ]}
                    >
                        <Input
                            className="login-input"
                            prefix={<LockOutlined />}
                            type="password"
                            placeholder="Password"
                        />
                    </Form.Item>

                    <Form.Item
                        name="confirmPassword"
                        dependencies={["password"]}
                        rules={[
                            { required: true, message: "Please confirm your password" },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue("password") === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error("Passwords do not match!"));
                                },
                            }),
                        ]}
                    >
                        <Input
                            className="login-input"
                            prefix={<LockOutlined />}
                            type="password"
                            placeholder="Confirm Password"
                        />
                    </Form.Item>

                    <Form.Item>
                        <AppButton
                            block
                            value="Sign Up"
                            className="appbutton"
                            htmlType="submit"
                            isLoading={isLoading}
                        />
                    </Form.Item>
                </Form>

                <div style={{ textAlign: "center", marginTop: 10 }}>
                    Already have an account?{" "}
                    <Link to="/" style={{ color: "#1890ff" }}>
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;
