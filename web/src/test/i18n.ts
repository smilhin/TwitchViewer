import {createInstance} from "i18next";
import {initReactI18next} from "react-i18next";
import ukCommon from "@/locales/uk/common.json";
import enCommon from "@/locales/en/common.json";
import ukHome from "@/locales/uk/home.json";
import enHome from "@/locales/en/home.json";

export async function createTestI18n(language: "uk" | "en" = "uk") {
    const instance = createInstance();
    await instance.use(initReactI18next).init({
        lng: language,
        fallbackLng: "uk",
        supportedLngs: ["uk", "en"],
        defaultNS: "common",
        ns: ["common", "home"],
        resources: {
            uk: {common: ukCommon, home: ukHome},
            en: {common: enCommon, home: enHome},
        },
        interpolation: {escapeValue: false},
    });
    return instance;
}
