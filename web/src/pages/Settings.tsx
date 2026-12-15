import {useTheme} from "next-themes";
import {Moon, Sun} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {useTranslation} from "react-i18next";
import {useEffect} from "react";

export function SettingsPage() {
    const {theme, setTheme} = useTheme();
    const {t, i18n} = useTranslation("settings");
    const isDark = theme !== "light";

    useEffect(() => { document.title = t("settings.pageTitle"); }, [i18n.resolvedLanguage, t]);

    return (
        <section className="space-y-6">
            <h1 className="text-3xl font-semibold tracking-tight">{t("settings.heading")}</h1>
            <Card className="max-w-2xl border-border/80 bg-card">
                <CardHeader>
                    <CardTitle>{t("settings.appearance")}</CardTitle>
                    <CardDescription>{t("settings.appearanceDescription")}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <span className="flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                            {isDark ? <Moon className="size-5" strokeWidth={1.75}/> : <Sun className="size-5" strokeWidth={1.75}/>}
                        </span>
                        <div>
                            <p className="font-medium">{isDark ? t("settings.darkMode") : t("settings.lightMode")}</p>
                            <p className="text-sm text-muted-foreground">{isDark ? t("settings.darkDescription") : t("settings.lightDescription")}</p>
                        </div>
                    </div>
                    <Button className="w-full sm:w-auto" variant="outline" onClick={() => setTheme(isDark ? "light" : "dark")}>
                        {isDark ? t("settings.switchToLight") : t("settings.switchToDark")}
                    </Button>
                </CardContent>
            </Card>
        </section>
    );
}
