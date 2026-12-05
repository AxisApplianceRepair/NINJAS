import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ROUTES_CONFIG } from "./config/routes.config";
import { ConfigProvider } from "antd";
import { LightTheme } from "./assets";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

function App() {
    const router = createBrowserRouter(ROUTES_CONFIG);

    return (
        <GoogleReCaptchaProvider
            reCaptchaKey={import.meta.env.VITE_RECAPTCHA_V3KEY}
            useEnterprise={true}
            scriptProps={{ async: true, defer: true, appendTo: "head" }}
        >
            <ConfigProvider theme={LightTheme}>
                <RouterProvider router={router} />
            </ConfigProvider>
        </GoogleReCaptchaProvider>
    );
}

export default App;