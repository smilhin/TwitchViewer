import {useTranslation} from "react-i18next";
import {appLanguage} from "@/locale";
import {formatNumber} from "@/lib/formatters";

export function StreamCount({count}: {count: number}) {
    const {t, i18n} = useTranslation("home");
    const language = appLanguage(i18n.resolvedLanguage ?? i18n.language);
    return <>{t("home.streamCount", {count, formattedCount: formatNumber(count, language)})}</>;
}
