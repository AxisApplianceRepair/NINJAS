import React from "react";
import { Col, Row } from "antd";
import { StyledSection7Container } from "./Section7.styles";
import { AddressIcon, ContactUsInfo1440 } from "../../../../assets";

export const Section7 = () => {
    return (
        <StyledSection7Container>
            <Col
                xs={{ pull: 1, span: 22, push: 1 }}
                lg={{ pull: 3, span: 18, push: 3 }}
                xl={{ pull: 4, span: 16, push: 4 }}
            >
                <Row align="middle" gutter={[24, 16]} wrap={false} className="contactRow">
                    <Col flex="none" className="imageCol">
                        <img
                            className="contactImage"
                            src={ContactUsInfo1440}
                            alt=""
                            aria-hidden="true"
                        />
                    </Col>

                    <Col flex="auto" className="contentCol">
                        <h2 className="heading">
                            Give us a call, send email request, or submit the form. We can help you!
                        </h2>

                        <div className="addressPill">
              <span className="addressIcon">
                <AddressIcon />
              </span>
                            <span className="addressText">
                Address: 2825 E Cottonwood Parkway, Suite 500, Salt Lake City, 84121
              </span>
                        </div>
                    </Col>
                </Row>
            </Col>
        </StyledSection7Container>
    );
};