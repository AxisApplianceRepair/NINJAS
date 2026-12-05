import React, { useState } from "react";
import { StyledMainContainer } from "./index.styles";
import {
  Section1,
  Section2,
  Section3,
  Section4,
  Section5,
  Section9,
} from "../../components";
import { Form, Grid, message } from "antd";

import { axiosConfig } from "../../config/axios.config";

import brandListJson from "../../assets/data/arrayOfBrands.json";
import servicesListJson from "../../assets/data/services.json";
import { MyModal } from "../../components/common/MyModal/MyModal";
import {useCaptchaVerify} from "../../utils/useCaptchaVerify.js";

const { useBreakpoint } = Grid;

export const Main = () => {
  const [form] = Form.useForm();
  const screens = useBreakpoint();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const { verify, isReady } = useCaptchaVerify();

  const handleOk = () => setIsModalOpen(false);
  const handleCancel = () => setIsModalOpen(false);

  const onFinishForm = async (values) => {
    if (!isReady) {
      message.error("Recaptcha is loading, try again in a moment");
      return;
    }

    setLoading(true);
    try {
      const result = await verify("SUBMIT_MAIN_FORM");

      console.log("captcha verify result:", result);
      message.success("Verified captcha")
      if (!result.ok) {
        message.error("Recaptcha verification failed");
        return;
      }

      const payload = Object.fromEntries(
        Object.entries(values).filter(([, value]) => {
          if (value === undefined || value === null) return false;
          return typeof value !== "string" || value.trim() !== "";
        })
      );

      await axiosConfig.post("/api/ninjas/client-lead", payload);

      form.resetFields();
      setIsModalOpen(false);
      message.success({ content: "Submitted" });
    } catch {
      message.error("Submission failed");
    } finally {
      setLoading(false);
    }
  };

  const arrayOfBlocks = [
    <Section1 setIsModalOpen={setIsModalOpen} />,
    <Section2 setIsModalOpen={setIsModalOpen} />,
    <Section3 setIsModalOpen={setIsModalOpen} />,
    <Section4 />,
    <Section5 setIsModalOpen={setIsModalOpen} />,
    <Section9 />,
  ];

  return (
      <StyledMainContainer>
        {arrayOfBlocks.map((item, index) => (
            <div key={index + "-site-section"}>{item}</div>
        ))}

        <MyModal
            screens={screens}
            form={form}
            loading={loading}
            isModalOpen={isModalOpen}
            handleOk={handleOk}
            handleCancel={handleCancel}
            onFinishForm={onFinishForm}
            servicesList={servicesListJson}
            brandList={brandListJson}
        />

        <div id="paypal-container-5BEZCTSSW4JMA"></div>
      </StyledMainContainer>
  );
};