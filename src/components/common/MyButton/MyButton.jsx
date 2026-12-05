import React from "react";
import { StyledMyButton } from "./MyButton.styles";

export const MyButton = ({ children, variant = "red", ...props }) => (
    <StyledMyButton $variant={variant} type="default" {...props}>
        {children}
    </StyledMyButton>
);