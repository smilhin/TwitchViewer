import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import type {Streamer} from "@twitchviewer/shared/src/types.ts";
import {Link} from "react-router-dom";
import {Badge} from "@/components/ui/badge.tsx";
import {useTranslation} from "react-i18next";
import {appLanguage} from "@/locale";
import {formatDate} from "@/lib/formatters";
import {StreamCount} from "@/components/twitchviewer-ui/StreamCount.tsx";

type StreamerCardProps = {
    streamer: Streamer;
};

export function StreamerCard({streamer}: StreamerCardProps) {
    const {t, i18n} = useTranslation("home");
    const language = appLanguage(i18n.resolvedLanguage ?? i18n.language);
    const params = new URLSearchParams({
        streamer: streamer.username,
    });

    return (
        <Card className="group mx-auto w-full gap-0 overflow-hidden border-border/80 bg-card !p-0 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/25" key={streamer.username}>
            <Link to={`/${language}/streamer?${params}`}>
                <div className="m-2 aspect-video overflow-hidden rounded-lg bg-muted">
                    <img src={`/api/streamer-pfp/${streamer.username}`} alt={t("home.avatarAlt", {name: streamer.username})}
                         className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                         loading="lazy"
                         onError={(e) => {
                             const img = e.currentTarget;
                             img.onerror = null;
                             img.src = "/logo.png";
                         }}
                    />
                </div>
            </Link>
            <CardHeader className="px-4 pb-4 pt-2">
                <CardTitle className="flex min-w-0 items-center justify-between gap-2">
                    <span className="min-w-0 truncate">{streamer.username}</span>
                    <Badge className="shrink-0" variant="secondary"><StreamCount count={streamer.recordingCount}/></Badge>
                </CardTitle>
                <CardDescription>{streamer.latest?.startedAt
                    ? t("home.latest", {date: formatDate(streamer.latest.startedAt, language)})
                    : t("home.latestUnavailable")}</CardDescription>
            </CardHeader>

        </Card>
    );
}
