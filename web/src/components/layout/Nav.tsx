import {NavLink, useParams} from "react-router-dom";
import {useTranslation} from "react-i18next";
import {Radio, Settings2, Tv} from "lucide-react";
import {cn} from "@/lib/utils";
import {LanguageSwitcher} from "@/components/layout/LanguageSwitcher.tsx";

const links = [
    {to: "/", label: "navigation.streamers"},
    {to: "/watch", label: "navigation.watch"},
    {to: "/settings", label: "navigation.settings"},
] as const;

export function Nav() {
    const {t} = useTranslation("common");
    const {locale = "uk"} = useParams<{locale: string}>();

    return (
        <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-6 sm:px-8">
                <NavLink to={`/${locale}`} aria-label={t("app.title")} className="flex shrink-0 items-center gap-3 font-semibold tracking-tight">
                    <span className="flex size-9 items-center justify-center overflow-hidden rounded-xl border border-primary/25 bg-primary/10 shadow-[0_0_24px_hsl(24_95%_53%_/_0.12)]">
                        <img src="/logo.png" alt="" className="h-7 w-auto" />
                    </span>
                    <span className="text-base">Twitch<span className="text-primary">Viewer</span></span>
                </NavLink>
                <nav aria-label={t("navigation.label")} className="flex items-center gap-0.5 rounded-xl border border-border/80 bg-card/80 p-1 sm:gap-1">
                    {links.map(({to, label}) => (
                        <NavLink
                            key={to}
                            to={`/${locale}${to === "/" ? "" : to}`}
                            end={to === "/"}
                            aria-label={t(label)}
                            className={({isActive}) => cn("flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors", isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground")}
                        >
                            {label === "navigation.streamers" ? <Radio className="size-4" strokeWidth={1.75} /> : label === "navigation.watch" ? <Tv className="size-4" strokeWidth={1.75} /> : <Settings2 className="size-4" strokeWidth={1.75} />}
                            <span className="hidden sm:inline">{t(label)}</span>
                        </NavLink>
                    ))}
                </nav>
                <div className="flex items-center gap-2">
                    <LanguageSwitcher/>
                    <a className="hidden items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:flex" target="_blank" rel="noopener noreferrer" href="https://github.com/smilhin">
                        <span className="size-1.5 rounded-full bg-primary" />{t("navigation.github")}
                    </a>
                </div>
            </div>
        </header>
    );
}
