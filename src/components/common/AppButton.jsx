import React from "react";
import { Button } from "antd";

const AppButton = ({ onClick, isLoading = false, disabled = false, type = "primary", className, value, block = false, htmlType = "button", icon = null, }) => {
    return (
        <Button
            block={block}
            type={type}
            onClick={onClick}
            loading={isLoading}
            disabled={disabled}
            className={className}
            htmlType={htmlType}
            icon={icon && !value ? icon : null}
        >
            {icon && value ? (
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    {icon}
                    {value}
                </span>
            ) : !icon ? (
                value
            ) : null}
        </Button>
    );
};

export default AppButton;
