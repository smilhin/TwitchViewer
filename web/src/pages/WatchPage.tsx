import '@videojs/react/video/skin.css';
import {Video, VideoPlayer, VideoSkin} from "@videojs/react/video";
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList
} from "@/components/ui/combobox.tsx";
import {useState} from "react";
import {getRecordings} from "@/api/recordings.ts";
import {useQuery} from "@tanstack/react-query";
import {useStreamers} from "@/hooks/useStreamers.ts";
import {Clapperboard, Radio} from "lucide-react";
import {useTranslation} from "react-i18next";
import {useEffect} from "react";
import {appLanguage} from "@/locale";
import {formatRecordingDate} from "@/lib/formatters";

export function WatchPage() {
    const {t, i18n} = useTranslation("watch");
    const language = appLanguage(i18n.resolvedLanguage ?? i18n.language);
    useEffect(() => { document.title = t("watch.pageTitle"); }, [i18n.resolvedLanguage, t]);
    const params = new URLSearchParams(window.location.search);
    const [selectedStreamer, setSelectedStreamer] = useState(
        params.get("streamer") ?? ""
    );
    const [selectedRecording, setSelectedRecording] = useState(
        params.get("file") ?? ""
    );

    const {data: streamerData} = useStreamers();
    const streamers = streamerData?.map(s => s.username);

    const {data: recordingList} = useQuery({
        queryKey: ["recordings", selectedStreamer],
        queryFn: () => getRecordings(selectedStreamer),
        enabled: selectedStreamer !== "",
    });
    const recordings = recordingList?.map((r) => r.file) ?? [];

    return (
        <section className="relative flex min-w-0 flex-col gap-4 sm:gap-6">
            <div
                className="grid w-full min-w-0 max-w-3xl gap-4 rounded-xl border border-border bg-card/80 p-3 shadow-lg shadow-black/10 sm:grid-cols-2 sm:p-5">
                <div className="space-y-2">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        <Radio className="size-3.5 text-primary"/>{t("watch.channel")}</p>
                    <Combobox items={streamers} value={selectedStreamer}
                              onValueChange={(value) => {
                                  setSelectedStreamer(value ?? "")
                                  setSelectedRecording("");
                              }}
                    >
                        <ComboboxInput placeholder={t("watch.selectStreamer")}/>
                        <ComboboxContent>
                            <ComboboxEmpty>{t("watch.noStreamers")}</ComboboxEmpty>
                            <ComboboxList>
                                {(item) => (
                                    <ComboboxItem key={item} value={item}>{item}</ComboboxItem>
                                )}
                            </ComboboxList>
                        </ComboboxContent>
                    </Combobox>
                </div>
                <div className="space-y-2">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        <Clapperboard className="size-3.5 text-accent"/>{t("watch.recording")}</p>
                    <Combobox items={recordings} value={selectedRecording}
                              onValueChange={(value) => setSelectedRecording(value ?? "")}>
                        <ComboboxInput placeholder={t("watch.selectRecording")}/>
                        <ComboboxContent>
                            <ComboboxEmpty>{t("watch.noRecordings")}</ComboboxEmpty>
                            <ComboboxList>
                                {(item) => (
                                    <ComboboxItem key={item} value={item}>
                                        {formatRecordingDate(item, language)}
                                    </ComboboxItem>
                                )}
                            </ComboboxList>
                        </ComboboxContent>
                    </Combobox>
                </div>
            </div>

            <div
                className="relative min-w-0 overflow-hidden rounded-xl bg-gradient-to-br from-primary via-accent to-primary p-px shadow-2xl shadow-primary/10">
                <div className="min-w-0 overflow-hidden rounded-lg bg-card p-1.5 sm:p-3" role="region" aria-label={t("watch.playerLabel")}>
                    <VideoPlayer>
                        <VideoSkin style={{width: '100%', aspectRatio: '16 / 9'}}>
                            {selectedStreamer && selectedRecording && (
                                <Video src={`/api/recordings/${selectedStreamer}/${selectedRecording}`} playsInline/>
                            )}
                        </VideoSkin>
                    </VideoPlayer>
                </div>
            </div>
        </section>);
}
