import {StreamerCard} from "@/components/twitchviewer-ui/StreamerCard.tsx";
import {useStreamers} from "@/hooks/useStreamers.ts";
import {Skeleton} from "@/components/ui/skeleton.tsx";
import {useTranslation} from "react-i18next";
import {useEffect} from "react";

export function HomePage() {
    const {t, i18n} = useTranslation("home");
    const {data: streamers, isPending: loadingStreamers} = useStreamers();

    useEffect(() => { document.title = t("home.pageTitle"); }, [i18n.resolvedLanguage, t]);

    return (
        <section className="space-y-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {loadingStreamers
                    ? Array.from({length: 3}, (_, i) => <Skeleton key={i} className="h-64 rounded-xl"/>)
                    : streamers?.map((s) => <StreamerCard key={s.username} streamer={s}/>)}
            </div>
        </section>
    );
}
