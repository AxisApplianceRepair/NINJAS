import React, { useState } from "react";
import { StyledArea } from "./index.styles";
import { Form, Grid, message } from "antd";
import { SectionArea2 } from "../../components";
import { axiosConfig } from "../../config/axios.config";

import brandListJson from "../../assets/data/arrayOfBrands.json";
import servicesListJson from "../../assets/data/services.json";
import { MyModal } from "../../components/common/MyModal/MyModal";
import {useCaptchaVerify} from "../../utils/useCaptchaVerify.js";

const { useBreakpoint } = Grid;

export const Area = () => {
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
      const result = await verify("SUBMIT_AREA_FORM");
      console.log("captcha verify result:", result);
      if (!result.ok) {
        message.error("Recaptcha verification failed");
        return;
      }


      // const { ok } = await verify("SUBMIT_AREA_FORM");
      //
      // if (!ok) {
      //   message.error("Recaptcha verification failed");
      //   return;
      // }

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
      //smth
    } finally {
      setLoading(false);
    }
  };

  return (
      <StyledArea>
        <SectionArea2 setIsModalOpen={setIsModalOpen} />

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
      </StyledArea>
  );
};