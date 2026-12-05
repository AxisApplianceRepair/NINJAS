import styled from 'styled-components';
import { Layout } from "antd";

export const StyledHeader = styled(Layout.Header)`
  position: fixed;
  width: 100%;
  height: clamp(64px, 8vw, 88px);
  padding: 0;
  background-color: #fff;
  box-shadow: ${({ $showAdaptiveMenu }) =>
    $showAdaptiveMenu ? "none" : "0 16px 24px -6px rgba(27, 36, 44, 0.16)"};
  border-bottom: ${({ $showAdaptiveMenu }) =>
    $showAdaptiveMenu ? "1px solid #091C44" : "none"};
  z-index: ${({ $showAdaptiveMenu }) => ($showAdaptiveMenu ? 1001 : 99)};

  .normalLogo {
    width: clamp(120px, 14vw, 180px);
    height: auto;
    cursor: pointer;
    transition: opacity 200ms ease;

    &:hover { opacity: 0.85; }
  }

  .adaptiveLogo {
    display: none;
    width: clamp(80px, 22vw, 120px);
    height: auto;
    cursor: pointer;
  }

  .menu-items {
    height: 100%;

    & > .ant-row {
      height: 100%;
      align-items: stretch;
    }

    .routeLink {
      position: relative;
      display: inline-flex;
      align-items: center;
      height: 100%;
      padding: 0 4px;
      font-size: clamp(14px, 1.1vw, 18px);
      font-weight: 600;
      color: #1D1D1F;
      cursor: pointer;
      transition: color 200ms ease;

      &:hover {
        color: #DD312B;
      }

      &:after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: 0;
        transform: translateX(-50%) scaleX(0);
        transform-origin: center;
        height: 4px;
        width: calc(100% + 16px);
        background: #DD312B;
        border-radius: 12px 12px 0 0;
        transition: transform 220ms ease, height 220ms ease;
      }

      &.active {
        color: #DD312B;

        &:after {
          transform: translateX(-50%) scaleX(1);
          height: 8px;
        }
      }
    }
  }

  .adaptive-menu {
    display: none;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 50px;
    width: clamp(36px, 5vw, 48px);
    height: clamp(36px, 5vw, 48px);
    padding: 0;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  @media (max-width: 938px) {
    .menu-items { display: none; }
    .adaptive-menu { display: flex; margin-left: clamp(4px, 1vw, 12px); }
  }

  @media (max-width: 530px) {
    .adaptiveLogo { display: flex; }
    .normalLogo   { display: none; }
  }
`;

export const StyledCallUsContainer = styled.div`
  display: flex;
  align-items: center;
  padding: clamp(4px, 0.6vw, 8px) clamp(10px, 1.2vw, 16px) clamp(4px, 0.6vw, 8px) clamp(6px, 0.8vw, 8px);
  background-color: #1D1D1F;
  border-radius: 40px;
  cursor: pointer;
  transition: background-color 200ms ease, transform 200ms ease;

  &:hover {
    background-color: #2c2c30;
    transform: translateY(-1px);
  }

  svg {
    width: clamp(24px, 2.2vw, 32px);
    height: clamp(24px, 2.2vw, 32px);
  }

  .phoneNumber {
    margin-left: clamp(6px, 0.8vw, 12px);
    font-size: clamp(12px, 1.4vw, 24px);
    line-height: 22px;
    letter-spacing: 0.5px;
    font-weight: 600;
    color: #fff;
    white-space: nowrap;
  }
`;