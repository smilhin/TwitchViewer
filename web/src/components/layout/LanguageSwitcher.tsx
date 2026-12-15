import {useTranslation} from "react-i18next";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {Button} from "@/components/ui/button.tsx";
import {languageStorageKey, type AppLanguage} from "@/locale";
import {cn} from "@/lib/utils";

const languages: {code: AppLanguage; shortKey: "language.ukShort" | "language.enShort"; nameKey: "language.ukrainian" | "language.english"}[] = [
    {code: "uk", shortKey: "language.ukShort", nameKey: "language.ukrainian"},
    {code: "en", shortKey: "language.enShort", nameKey: "language.english"},
];

export function LanguageSwitcher() {
    const {t, i18n} = useTranslation("common");
    const navigate = useNavigate();
    const location = useLocation();
    const {locale} = useParams<{locale: string}>();

    function selectLanguage(language: AppLanguage) {
        window.localStorage.setItem(languageStorageKey, language);
        const suffix = location.pathname.replace(/^\/(uk|en)(?=\/|$)/, "");
        void i18n.changeLanguage(language).then(() => {
            document.documentElement.lang = language;
            document.documentElement.dir = "ltr";
            navigate(`/${language}${suffix}${location.search}${location.hash}`);
        });
    }

    return (
        <div className="flex items-center rounded-lg border border-border/80 bg-card/80 p-0.5" role="group" aria-label={t("language.switcherLabel")}>
            {languages.map(({code, shortKey, nameKey}) => (
                <Button
                    key={code}
                    type="button"
                    size="sm"
                    variant="ghost"
                    aria-label={t(nameKey)}
                    aria-pressed={(locale ?? i18n.language) === code}
                    onClick={() => selectLanguage(code)}
                    className={cn("h-7 px-2 text-xs", (locale ?? i18n.language) === code && "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary")}
                >
                    {t(shortKey)}
                </Button>
            ))}
        </div>
    );
}
