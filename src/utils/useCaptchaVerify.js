import { useCallback } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import axios from "axios";

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_V3KEY;
const PROJECT_ID = import.meta.env.VITE_RECAPTCHA_PROJECT_ID;
const VERIFY_URL = "https://captcha.axisrepair.com/verify";

export const useCaptchaVerify = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const verify = useCallback(
    async (action) => {
      if (!executeRecaptcha) {
        return { ok: false, reason: "not_ready" };
      }

      try {
        const token = await executeRecaptcha(action);

        const res = await axios.post(VERIFY_URL, {
          projectID: PROJECT_ID,
          recaptchaKey: SITE_KEY,
          token,
          recaptchaAction: action,
        });

        return {
          ok: res.data?.success === true,
          data: res.data,
        };
      } catch (e) {
        return { ok: false, reason: "request_failed", error: e };
      }
    },
    [executeRecaptcha]
  );

  return { verify, isReady: !!executeRecaptcha };
};