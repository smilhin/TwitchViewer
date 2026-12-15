import i18n from "i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import {initReactI18next} from "react-i18next";
import type common from "@/locales/uk/common.json";
import type home from "@/locales/uk/home.json";
import type streamer from "@/locales/uk/streamer.json";
import type watch from "@/locales/uk/watch.json";
import type settings from "@/locales/uk/settings.json";
import {languageStorageKey, normalizeDetectedLanguage, supportedLanguages} from "@/locale";

declare module "i18next" {
    interface CustomTypeOptions {
        defaultNS: "common";
        resources: {
            common: typeof common;
            home: typeof home;
            streamer: typeof streamer;
            watch: typeof watch;
            settings: typeof settings;
        };
        returnNull: false;
    }
}

export const i18nReady = i18n
    .use(Backend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        fallbackLng: "uk",
        supportedLngs: [...supportedLanguages],
        nonExplicitSupportedLngs: false,
        defaultNS: "common",
        ns: ["common"],
        backend: {loadPath: "/locales/{{lng}}/{{ns}}.json"},
        detection: {
            order: ["localStorage", "navigator"],
            lookupLocalStorage: languageStorageKey,
            caches: [],
            convertDetectedLanguage: normalizeDetectedLanguage,
        },
        interpolation: {escapeValue: false},
        returnNull: false,
        parseMissingKeyHandler: (key) => {
            if (import.meta.env.DEV) console.warn(`[i18n] Missing translation: ${key}`);
            return import.meta.env.PROD ? "" : key;
        },
    });

export default i18n;
