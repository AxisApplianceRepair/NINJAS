import React from "react";
import { Col, Row, Grid } from "antd";
import { StyledSection5Container } from "./Section5.styles";
import {
    Badge,
    BookStepIcon,
    ListStepIcon,
    WrenchStepIcon,
    MedalStepIcon,
} from "../../../../assets";
import { MyButton } from "../../../common/MyButton/MyButton";

const { useBreakpoint } = Grid;

export const Section5 = ({ setIsModalOpen }) => {
    const screens = useBreakpoint();

    const steps = [
        {
            icon: <BookStepIcon />,
            title: "Book Online Or With Phone",
            description: "Tell us about your \n appliance repair needs.",
        },
        {
            icon: <ListStepIcon />,
            title: "We Identify the Problem",
            description: "Schedule your convenient appointment time.",
        },
        {
            icon: <WrenchStepIcon />,
            title: "Our Specialist Arrives",
            description:
                "Technician performs diagnostic and \n provides repair recommendation.",
        },
        {
            icon: <MedalStepIcon />,
            title: "We Solve Your Problem",
            description: "The job is done and backed by our workmanship promise.",
        },
    ];

    return (
        <StyledSection5Container>
            <Col
                xs={{ pull: 1, span: 22, push: 1 }}
                lg={{ pull: 3, span: 18, push: 3 }}
                xl={{ pull: 4, span: 16, push: 4 }}
            >
                <Row justify="center" style={{ position: "relative" }}>
                    <Badge style={{ position: "absolute", top: -90 }} />
                </Row>

                <Row
                    className="textBlock"
                    style={{ flexDirection: "column", paddingTop: 90, marginBottom: 60 }}
                    align="middle"
                >
                    <h1 className="title">
                        Is your appliance broken? <br /> Let us help you!
                    </h1>
                    <span className="subtitle">
            Your satisfaction is our guarantee. Don't wait – if you need an
            appliance fixed, call us now! We're {screens.lg && <br />}
                        available 7 days a week to answer your questions and address
            household appliance issues.
          </span>
                </Row>

                <div className="stepsGrid">
                    {steps.map((step, idx) => (
                        <div className="stepItem" key={idx}>
                            <div className="stepIcon">{step.icon}</div>
                            <div className="stepTitle">{step.title}</div>
                            <div className="stepDescription">{step.description}</div>
                        </div>
                    ))}
                </div>

                <Row justify="center" style={{ paddingTop: 60, paddingBottom: 60 }}>
                    <MyButton variant="white" onClick={() => setIsModalOpen(true)}>
                        Schedule Appointment
                    </MyButton>
                </Row>
            </Col>
        </StyledSection5Container>
    );
};