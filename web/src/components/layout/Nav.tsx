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
            <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 px-3 py-2 sm:flex sm:h-16 sm:justify-between sm:gap-4 sm:px-6 sm:py-0 lg:gap-6 lg:px-8">
                <NavLink to={`/${locale}`} aria-label={t("app.title")} className="flex min-w-0 items-center gap-2 font-semibold tracking-tight sm:gap-3">
                    <span className="flex size-9 items-center justify-center overflow-hidden rounded-xl border border-primary/25 bg-primary/10 shadow-[0_0_24px_hsl(24_95%_53%_/_0.12)]">
                        <img src="/logo.png" alt="" className="h-7 w-auto" />
                    </span>
                    <span className="truncate text-sm sm:text-base">Twitch<span className="text-primary">Viewer</span></span>
                </NavLink>
                <nav aria-label={t("navigation.label")} className="col-span-2 row-start-2 mx-auto flex items-center gap-0.5 rounded-xl border border-border/80 bg-card/80 p-1 sm:order-none sm:row-auto sm:mx-0 sm:gap-1">
                    {links.map(({to, label}) => (
                        <NavLink
                            key={to}
                            to={`/${locale}${to === "/" ? "" : to}`}
                            end={to === "/"}
                            aria-label={t(label)}
                            className={({isActive}) => cn("flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors sm:gap-2 sm:px-3", isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground")}
                        >
                            {label === "navigation.streamers" ? <Radio className="size-4" strokeWidth={1.75} /> : label === "navigation.watch" ? <Tv className="size-4" strokeWidth={1.75} /> : <Settings2 className="size-4" strokeWidth={1.75} />}
                            <span className="hidden md:inline">{t(label)}</span>
                        </NavLink>
                    ))}
                </nav>
                <div className="flex items-center justify-self-end gap-2 sm:order-none sm:justify-self-auto">
                    <LanguageSwitcher/>
                    <a className="hidden items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground md:flex" target="_blank" rel="noopener noreferrer" href="https://github.com/smilhin">
                        <span className="size-1.5 rounded-full bg-primary" />{t("navigation.github")}
                    </a>
                </div>
            </div>
        </header>
    );
}
