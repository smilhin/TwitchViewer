import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Badge} from "@/components/ui/badge.tsx";
import {Link} from "react-router-dom";
import type {Recording} from "@/api/recordings.ts";
import {useTranslation} from "react-i18next";
import {appLanguage} from "@/locale";
import {formatDate, formatNumber, formatTime} from "@/lib/formatters";

const THUMBNAIL_COUNT = 4;

type RecordingCardProps = {
    streamer: string;
    recording: Recording;
};

export function RecordingCard({streamer, recording}: RecordingCardProps) {
    const {t, i18n} = useTranslation("streamer");
    const language = appLanguage(i18n.resolvedLanguage ?? i18n.language);
    const base = recording.file.replace(/\.mp4$/, "");
    const date = formatDate(recording.startedAt, language);
    const time = formatTime(recording.startedAt, language);

    const params = new URLSearchParams({streamer, file: recording.file});

    return (
        <Card className="group mx-auto w-full gap-0 overflow-hidden border-border/80 bg-card !p-0 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/25">
            <Link to={`/${language}/watch?${params}`}>
                <div
                    className="m-2 grid aspect-video grid-cols-2 grid-rows-2 gap-1 overflow-hidden rounded-lg bg-muted">
                    {Array.from({length: THUMBNAIL_COUNT}, (_, i) => (
                        <img
                            key={i}
                            src={`/api/thumbnail/${encodeURIComponent(streamer)}/${encodeURIComponent(`${base}_thumb_${i + 1}.png`)}`}
                            alt={t("streamer.recording.thumbnailAlt", {date, index: formatNumber(i + 1, language)})}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            loading="lazy"
                            onError={(e) => {
                                const img = e.currentTarget;
                                img.onerror = null;
                                img.src = "/logo.png";
                            }}
                        />
                    ))}
                </div>
            </Link>
            <CardHeader className="px-4 pb-4 pt-2">
                <CardTitle className="flex min-w-0 items-center justify-between gap-2">
                    <span className="min-w-0 truncate">{date}</span>
                    <Badge className="shrink-0" variant="secondary">{time}</Badge>
                </CardTitle>
                <CardDescription className="truncate">{recording.file}</CardDescription>
            </CardHeader>
        </Card>
    );
}
