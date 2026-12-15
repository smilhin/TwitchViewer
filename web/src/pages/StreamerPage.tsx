import {useSearchParams} from "react-router-dom";
import {Badge} from "@/components/ui/badge.tsx";
import {Skeleton} from "@/components/ui/skeleton.tsx";
import {Empty, EmptyDescription, EmptyHeader, EmptyTitle} from "@/components/ui/empty.tsx";
import {RecordingCard} from "@/components/twitchviewer-ui/RecordingCard.tsx";
import {useRecordings} from "@/hooks/useRecordings.ts";
import {useTranslation} from "react-i18next";
import {useEffect} from "react";
import {appLanguage} from "@/locale";
import {formatNumber} from "@/lib/formatters";

export function StreamerPage() {
    const [searchParams] = useSearchParams();
    const streamer = searchParams.get("streamer") ?? "";
    const {t, i18n} = useTranslation("streamer");
    const language = appLanguage(i18n.resolvedLanguage ?? i18n.language);

    const {data: recordings, isPending, error} = useRecordings(streamer);

    useEffect(() => {
        document.title = streamer
            ? t("streamer.pageTitle", {name: streamer})
            : t("streamer.emptyPageTitle");
    }, [i18n.resolvedLanguage, streamer, t]);

    if (!streamer) {
        return (
            <Empty>
                <EmptyHeader>
                    <EmptyTitle>{t("streamer.selectionEmpty.title")}</EmptyTitle>
                    <EmptyDescription>{t("streamer.selectionEmpty.description")}</EmptyDescription>
                </EmptyHeader>
            </Empty>
        );
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
                <h1 className="font-heading text-3xl font-semibold tracking-tight">{streamer}</h1>
                {recordings && <Badge variant="secondary">{t("streamer.recordingCount", {count: recordings.length, formattedCount: formatNumber(recordings.length, language)})}</Badge>}
            </div>

            {error && <p className="text-sm text-destructive">{t("streamer.loadError")}</p>}

            {!error && recordings?.length === 0 && (
                <Empty>
                    <EmptyHeader>
                        <EmptyTitle>{t("streamer.recordingsEmpty.title")}</EmptyTitle>
                        <EmptyDescription>{t("streamer.recordingsEmpty.description", {name: streamer})}</EmptyDescription>
                    </EmptyHeader>
                </Empty>
            )}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {isPending
                    ? Array.from({length: 3}, (_, i) => <Skeleton key={i} className="h-56 rounded-xl"/>)
                    : recordings?.map((r) => (
                        <RecordingCard key={r.file} streamer={streamer} recording={r}/>
                    ))}
            </div>
        </div>
    );
}

