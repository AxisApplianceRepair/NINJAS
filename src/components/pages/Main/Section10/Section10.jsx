import React, { useState } from "react";
import { StyledSection10Container } from "./Section10.styles";
import { Col, Form, Input, Row, Select, Grid, message } from "antd";

import {
  ContactUsImage,
  ContactUsImageMobile,
  ContactUsImageTablet,
} from "../../../../assets";
import { MyButton } from "../../../common/MyButton/MyButton";
import { PhoneInput } from "../../../common/MyPhoneInput/index.jsx";
import { axiosConfig } from "../../../../config/axios.config";
import { useCaptchaVerify } from "../../../../utils/useCaptchaVerify.js";

const { Option } = Select;
const { useBreakpoint } = Grid;

export const Section10 = () => {
  const screens = useBreakpoint();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const { verify, isReady } = useCaptchaVerify();

  const services = [
    "Question",
    "Request",
    "Additional information",
    "Proposal",
    "Complaint",
    "Other",
  ];

  const onFinishForm = async (values) => {
    if (!isReady) {
      message.error("Recaptcha is loading, try again in a moment");
      return;
    }

    setLoading(true);
    try {
      const { ok } = await verify("SUBMIT_CONTACT_FORM");

      if (!ok) {
        message.error("Recaptcha verification failed");
        return;
      }

      const payload = Object.fromEntries(
        Object.entries(values).filter(([, value]) => {
          if (value === undefined || value === null) return false;
          return typeof value !== "string" || value.trim() !== "";
        })
      );

      await axiosConfig.post("/api/ninjas/contact-us", payload);

      form.resetFields();
      message.success({ content: "Submitted" });
    } catch {
      // smth
    } finally {
      setLoading(false);
    }
  };

  const contactImage = screens.lg
      ? ContactUsImage
      : screens.md
          ? ContactUsImageTablet
          : ContactUsImageMobile;

  return (
      <StyledSection10Container>
        <Col
            xs={{ pull: 1, span: 22, push: 1 }}
            lg={{ pull: 3, span: 18, push: 3 }}
            xl={{ pull: 4, span: 16, push: 4 }}
        >
          <Row className="textBlock" style={{ flexDirection: "column" }} align="middle">
            <h1 className="title">Contact us</h1>
            <span className="subtitle">
            Our customer service representatives operate 7 days a week including weekends & holidays.
              {screens.lg && <br />} If you have any questions at all, feel free to send a message, or give us a call.
          </span>
          </Row>

          <Row gutter={[24, 32]} className="formImageRow">
            <Col xs={24} md={12}>
              <Form onFinish={onFinishForm} form={form} layout="vertical" className="contactForm">
                <Form.Item name="name" rules={[{ required: true, message: "Please enter your name" }]}>
                  <Input placeholder="Name" style={{ height: 56 }} />
                </Form.Item>

                <Form.Item
                    name="email"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your email address in a correct format",
                        pattern: new RegExp(
                            /^[a-zA-Z0-9^<>()[\]\\_%.#\s@"$&!]+@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3})|(([a-zA-Z0-9]+\.)+[a-zA-Z]{2,}))$/gm
                        ),
                      },
                    ]}
                >
                  <Input placeholder="Email Address" style={{ height: 56 }} />
                </Form.Item>

                <Form.Item
                    name="phone"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your phone number",
                        pattern: /^\(\d{3}\)\d{3}-\d{4}$/,
                      },
                    ]}
                >
                  <PhoneInput mask="(000)000-0000" placeholder="Phone number" style={{ height: 56 }} />
                </Form.Item>

                <Form.Item name="service" rules={[{ required: true, message: "Please select a request type" }]}>
                  <Select placeholder="Request type" style={{ height: 56 }}>
                    {services.map((item) => (
                        <Option value={item} key={item}>
                          {item}
                        </Option>
                    ))}
                  </Select>
                </Form.Item>

                <Form.Item name="description" rules={[{ required: true, message: "Please enter a comment" }]}>
                  <Input.TextArea placeholder="Message" autoSize={{ minRows: 5 }} />
                </Form.Item>

                <MyButton loading={loading} type="primary" htmlType="submit">
                  Send Message
                </MyButton>
                <p style={{ fontSize: 11, color: "#888", textAlign: "center", margin: 0 }}>
                  By providing a telephone number and submitting this form you are consenting to be contacted by SMS text message. Message & data rates may apply. You can reply STOP to opt-out of further messaging.
                </p>
              </Form>
            </Col>

            <Col xs={24} md={12} className="imageCol">
              <img className="contactImage" src={contactImage} alt="" />
            </Col>
          </Row>
        </Col>
      </StyledSection10Container>
  );
};