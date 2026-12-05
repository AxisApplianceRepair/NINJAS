import React from "react";
import { Col, Form, Input, Modal, Row, Select } from "antd";
import { MyStyledDropdown } from "../MyStyledDropdown/MyStyledDropdown";
import { MyButton } from "../MyButton/MyButton";
import { PhoneInput } from "../MyPhoneInput/index.jsx";
import {ZipInput} from "../MyZipInput/index.jsx";

const { Option } = Select;

export const MyModal = ({
                            screens,
                            form,
                            isModalOpen,
                            handleOk,
                            handleCancel,
                            onFinishForm,
                            servicesList,
                            brandList,
                            loading,
                        }) => {
    return (
        <Modal
            className="custom-form"
            title="Book your service"
            width={!screens.sm ? 400 : !screens.xl ? 728 : 904}
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
            footer={() => {}}
        >
            <Form form={form} onFinish={onFinishForm}>
                <Row justify="space-between">
                    <Col xs={24} xl={12}>
                        <Row justify="space-between">
                            <Col xs={24} lg={{ span: 11 }}>
                                <Form.Item
                                    name="firstName"
                                    rules={[{ required: true, message: "Please enter your first name" }]}
                                >
                                    <Input placeholder="First name" style={{ height: 56 }} />
                                </Form.Item>
                            </Col>
                            <Col xs={24} lg={{ span: 11 }}>
                                <Form.Item name="lastName">
                                    <Input placeholder="Last name" style={{ height: 56 }} />
                                </Form.Item>
                            </Col>
                        </Row>
                    </Col>
                    <Col xs={24} xl={11}>
                        <Form.Item
                            name="streetAddress"
                            rules={[{ required: true, message: "Please enter your street address" }]}
                        >
                            <Input placeholder="Street address" style={{ height: 56 }} />
                        </Form.Item>
                    </Col>
                </Row>

                <Row justify="space-between">
                    <Col xs={24} xl={12}>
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
                    </Col>
                    <Col xs={24} xl={11}>
                        <Form.Item
                            name="zipCode"
                            rules={[
                                {
                                    required: true,
                                    message: "Please enter a valid US ZIP code",
                                    pattern: /^\d{5}(-\d{4})?$/,
                                },
                            ]}
                        >
                            <ZipInput placeholder="ZIP code" style={{ height: 56 }} />
                        </Form.Item>
                    </Col>
                </Row>

                <Row justify="space-between">
                    <Col xs={24} xl={12}>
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
                            <Input placeholder="Email" style={{ height: 56 }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} xl={11}>
                        <Form.Item
                            name="requestedDayTime"
                            rules={[{ required: true, message: "Please enter your requested day and time" }]}
                        >
                            <Input placeholder="Requested day and time" style={{ height: 56 }} />
                        </Form.Item>
                    </Col>
                </Row>

                <Row justify="space-between">
                    <Col xs={24} xl={12}>
                        <Form.Item
                            name="applianceType"
                            style={{ height: 56 }}
                            rules={[{ required: true, message: "Please enter your application type" }]}
                        >
                            <Select
                                showSearch
                                virtual={false}
                                dropdownRender={(menu) => <MyStyledDropdown>{menu}</MyStyledDropdown>}
                                filterOption={(input, option) =>
                                    option.value.toLowerCase().indexOf(input.toLowerCase()) >= 0
                                }
                                placeholder="Appliance type"
                                style={{ height: 56 }}
                            >
                                {servicesList.map((item, index) => (
                                    <Option key={`service-main-${index}`} value={item}>
                                        {item}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col xs={24} xl={11}>
                        <Form.Item
                            name="applianceBrand"
                            rules={[{ required: true, message: "Please enter your appliance brand" }]}
                        >
                            <Select
                                showSearch
                                virtual={false}
                                dropdownRender={(menu) => <MyStyledDropdown>{menu}</MyStyledDropdown>}
                                filterOption={(input, option) =>
                                    option.value.toLowerCase().indexOf(input.toLowerCase()) >= 0
                                }
                                placeholder="Appliance brand"
                                style={{ height: 56 }}
                            >
                                {brandList.map((item, index) => (
                                    <Option value={item} key={item + "--" + index}>
                                        {item}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>

                <Row justify="space-between">
                    <Col xs={24} xl={12}>
                        <Form.Item name="model">
                            <Input placeholder="Model (if available)" style={{ height: 56 }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} xl={11}>
                        <Form.Item name="serial">
                            <Input placeholder="Serial (if available)" style={{ height: 56 }} />
                        </Form.Item>
                    </Col>
                </Row>

                <Row>
                    <Col xs={24} lg={24}>
                        <Form.Item
                            name="description"
                            rules={[{ required: true, message: "Please enter your message" }]}
                        >
                            <Input.TextArea autoSize={{ minRows: 3 }} placeholder="Description of the problem" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row justify="center">
                    <MyButton loading={loading} type="primary" htmlType="submit">
                        Submit
                    </MyButton>
                </Row>

                <Row style={{ marginTop: 16 }}>
                    <Col xs={24}>
                        <p style={{ fontSize: 11, color: "#888", textAlign: "center", margin: 0 }}>
                            This site is protected by reCAPTCHA and the Google{" "}
                            <a style={{color: "#888"}} href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                                Privacy Policy
                            </a>{" "}
                            and{" "}
                            <a style={{color: "#888"}} href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
                                Terms of Service
                            </a>{" "}
                            apply.
                        </p>
                        <p style={{ fontSize: 11, color: "#888", textAlign: "center", margin: 0 }}>
                            By providing a telephone number and submitting this form you are consenting to be contacted by SMS text message. Message & data rates may apply. You can reply STOP to opt-out of further messaging.
                        </p>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};