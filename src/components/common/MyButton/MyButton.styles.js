import styled, {css} from "styled-components";
import {Button} from "antd";

const VARIANTS = {
  red: {
    bg: "#DD312B", bgHover: "#C12722", bgActive: "#A81F1B", color: "#FFFFFF", border: "transparent",
  }, black: {
    bg: "#1D1D1F", bgHover: "#2C2C30", bgActive: "#000000", color: "#FFFFFF", border: "transparent",
  }, white: {
    bg: "#FFFFFF", bgHover: "#F4F4F4", bgActive: "#E8E8E8", color: "#1D1D1F", border: "#1D1D1F",
  },
};

const variantStyles = ($variant) => {
  const v = VARIANTS[$variant] || VARIANTS.red;
  
  return css`
      background-color: ${v.bg};
      border: 1px solid ${v.border};
      color: ${v.color};

      span:not(.ant-btn-loading-icon) {
          color: ${v.color};
      }

      &:not(:disabled):hover {
          background-color: ${v.bgHover} !important;
          border-color: ${v.border} !important;
          color: ${v.color} !important;
      }

      &:not(:disabled):active {
          background-color: ${v.bgActive} !important;
          border-color: ${v.border} !important;
          color: ${v.color} !important;
      }

      &:not(:disabled):hover span:not(.ant-btn-loading-icon),
      &:not(:disabled):active span:not(.ant-btn-loading-icon) {
          color: ${v.color} !important;
      }
  `;
};

export const StyledMyButton = styled(Button).withConfig({
  shouldForwardProp: (prop) => prop !== "$variant",
})`
    height: 56px;
    padding: 0 32px;
    border-radius: 40px;
    text-transform: uppercase;
    transition: background-color 200ms ease, transform 150ms ease, box-shadow 200ms ease;

    &:not(:disabled):hover {
        transform: translateY(-1px);
        box-shadow: 0 6px 16px -6px rgba(27, 36, 44, 0.25);
    }

    &:not(:disabled):active {
        transform: translateY(0);
        box-shadow: none;
    }

    span:not(.ant-btn-loading-icon) {
        font-weight: 600;
        letter-spacing: 2px;
        font-size: 18px;
        line-height: 24px;

        @media (max-width: 500px) {
            padding-left: 0 !important;
            padding-right: 0 !important;
            font-size: 14px;
            line-height: 22px;
        }
    }

    @media (max-width: 862px) {
        padding: 0 20px;

        span:not(.ant-btn-loading-icon) {
            font-size: 14px;
            letter-spacing: 1px;
        }
    }

    @media (max-width: 377px) {
        height: 40px;
        padding: 0 20px;
    }

    ${({$variant}) => variantStyles($variant)}
`;