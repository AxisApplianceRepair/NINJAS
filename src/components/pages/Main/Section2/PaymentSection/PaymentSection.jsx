import React from "react";
import { Col, Row } from "antd";
import { StyledPaymentSection } from "./PaymentSection.styles";
import {
  AmericanExpressIcon,
  MasterCardIcon,
  VisaIcon,
} from "../../../../../assets";

export const PaymentSection = () => {
  const handlePayClick = () => {
    window.open(" https://app.iwallet.com/p/0067c007-e5b5-47d2-b306-8d9578c8611b");
  };

  return (
      <StyledPaymentSection>
        <Col
            xs={{ span: 22, offset: 1 }}
            lg={{ span: 18, offset: 3 }}
            xl={{ span: 16, offset: 4 }}
            className="inner"
        >
          <Row align="middle" gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <p className="description">
                We offer a simple, secure and convenient way to pay online
                for the repair service
              </p>
            </Col>

            <Col xs={24} md={12}>
              <button
                  type="button"
                  className="payButton"
                  onClick={handlePayClick}
              >
              <span className="payButton__text">
                Pay online for your service
              </span>
                <span className="payButton__icons">
                <VisaIcon />
                <MasterCardIcon />
                <AmericanExpressIcon />
              </span>
              </button>
            </Col>
          </Row>
        </Col>
      </StyledPaymentSection>
  );
};