import React, { useMemo, useState } from "react";
import { StyledCallUsContainer, StyledHeader } from "./Header.styles";
import { Button, Col, Modal, Row } from "antd";
import {
    AdaptiveLogoIcon,
    AdaptiveMenuClose,
    AdaptiveMenuOpen,
    LogoIcon,
    PhoneIcon,
} from "../../assets";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ROUTE_PATH } from "../../constants";

export const Header = () => {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const [showAdaptiveMenu, setShowAdaptiveMenu] = useState(false);

    const menuItems = useMemo(
        () => [
            { key: "main",     label: "Home",     path: ROUTE_PATH.MAIN },
            { key: "brands",   label: "Brands",   path: ROUTE_PATH.BRANDS },
            { key: "area",     label: "Area",     path: ROUTE_PATH.AREA },
            { key: "contacts", label: "Contacts", path: ROUTE_PATH.CONTACTS },
        ],
        []
    );

    const handleNavigate = (to) => {
        navigate(to);
        setShowAdaptiveMenu(false);
    };

    const isActive = (path) => (path === pathname ? "active" : "");

    return (
        <StyledHeader $showAdaptiveMenu={showAdaptiveMenu}>
            <Col
                xs={{ pull: 1, span: 22, push: 1 }}
                lg={{ pull: 3, span: 18, push: 3 }}
                xl={{ pull: 4, span: 16, push: 4 }}
                style={{ height: "100%" }}
            >
                <Row align="middle" justify="space-between" style={{ height: "100%" }}>
                    <AdaptiveLogoIcon
                        className="adaptiveLogo"
                        onClick={() => handleNavigate(ROUTE_PATH.MAIN)}
                    />
                    <LogoIcon
                        className="normalLogo"
                        onClick={() => handleNavigate(ROUTE_PATH.MAIN)}
                    />

                    <Col span={9} className="menu-items">
                        <Row justify="space-between">
                            {menuItems.map(({ key, label, path }) => (
                                <span
                                    key={key}
                                    className={`routeLink ${key} ${isActive(path)}`}
                                    onClick={() => handleNavigate(path)}
                                >
                                    {label}
                                </span>
                            ))}
                        </Row>
                    </Col>

                    <Row align="middle" style={{ position: "relative" }}>
                        <Link to="tel:(801) 348-8418">
                            <StyledCallUsContainer>
                                <PhoneIcon />
                                <span className="phoneNumber">(801) 348-8418</span>
                            </StyledCallUsContainer>
                        </Link>

                        <Button
                            className="adaptive-menu"
                            onClick={() => setShowAdaptiveMenu((v) => !v)}
                        >
                            {showAdaptiveMenu ? <AdaptiveMenuClose /> : <AdaptiveMenuOpen />}
                        </Button>
                    </Row>
                </Row>
            </Col>

            <Modal
                className="adaptive-menu-content"
                open={showAdaptiveMenu}
                width="100%"
                footer={null}
                onOk={() => setShowAdaptiveMenu(false)}
                onCancel={() => setShowAdaptiveMenu(false)}
            >
                <Row justify="center" gutter={[0, 16]}>
                    {menuItems.map(({ key, label, path }) => (
                        <Col key={key} xs={24} sm={4}>
                            <span
                                className={`routeLink ${key} ${isActive(path)}`}
                                onClick={() => handleNavigate(path)}
                            >
                                {label}
                            </span>
                        </Col>
                    ))}
                </Row>
            </Modal>
        </StyledHeader>
    );
};