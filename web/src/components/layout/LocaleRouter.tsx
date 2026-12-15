import {type ReactNode, useEffect, useState} from "react";
import {Navigate, useLocation} from "react-router-dom";
import i18n, {i18nReady} from "@/i18n";
import {resolvePreferredLanguage, type AppLanguage} from "@/locale";

const languageSegments: AppLanguage[] = ["uk", "en"];

function languageFromPath(pathname: string): AppLanguage | null {
    const segment = pathname.split("/")[1];
    return languageSegments.includes(segment as AppLanguage) ? segment as AppLanguage : null;
}

function setMetaProperty(property: string, content: string) {
    let meta = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
    if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", property);
        document.head.append(meta);
    }
    meta.content = content;
}

function setAlternateLink(language: string, href: string) {
    let link = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${language}"]`);
    if (!link) {
        link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = language;
        document.head.append(link);
    }
    link.href = href;
}

function updateLocaleMetadata(language: AppLanguage, pathname: string) {
    const pathWithoutLanguage = pathname.replace(/^\/(uk|en)(?=\/|$)/, "") || "/";
    const localizedPath = (locale: AppLanguage) => `${window.location.origin}/${locale}${pathWithoutLanguage}`;

    document.documentElement.lang = language;
    document.documentElement.dir = "ltr";
    setAlternateLink("uk", localizedPath("uk"));
    setAlternateLink("en", localizedPath("en"));
    setAlternateLink("x-default", localizedPath("uk"));
    setMetaProperty("og:locale", language === "uk" ? "uk_UA" : "en_US");
    setMetaProperty("og:locale:alternate", language === "uk" ? "en_US" : "uk_UA");
}

export function LocaleRouter({children}: {children: ReactNode}) {
    const location = useLocation();
    const urlLanguage = languageFromPath(location.pathname);
    const [readyLanguage, setReadyLanguage] = useState<AppLanguage | null>(null);

    useEffect(() => {
        if (!urlLanguage) return;
        let cancelled = false;
        void i18nReady.then(() => i18n.changeLanguage(urlLanguage)).then(() => {
            if (cancelled) return;
            document.documentElement.lang = urlLanguage;
            document.documentElement.dir = "ltr";
            setReadyLanguage(urlLanguage);
        }).catch(() => {
            if (!cancelled) setReadyLanguage(urlLanguage);
        });
        return () => { cancelled = true; };
    }, [urlLanguage]);

    useEffect(() => {
        if (urlLanguage && readyLanguage === urlLanguage) {
            updateLocaleMetadata(urlLanguage, location.pathname);
        }
    }, [location.pathname, readyLanguage, urlLanguage]);

    if (!urlLanguage) {
        const locale = resolvePreferredLanguage();
        return <Navigate to={`/${locale}${location.pathname === "/" ? "" : location.pathname}${location.search}${location.hash}`} replace/>;
    }

    if (readyLanguage !== urlLanguage) return null;
    return children;
}
