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

export function WatchPage() {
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
        <div className={"flex flex-col gap-3"}>
            <div className="flex flex-row gap-2 w-full max-w-sm">
                <Combobox items={streamers} value={selectedStreamer}
                          onValueChange={(value) => {
                              setSelectedStreamer(value ?? "")
                              setSelectedRecording("");
                          }}
                >
                    <ComboboxInput placeholder={"Select a streamer..."}/>
                    <ComboboxContent>
                        <ComboboxEmpty>No streamers found.</ComboboxEmpty>
                        <ComboboxList>
                            {(item) => (
                                <ComboboxItem key={item} value={item}>{item}</ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>
                <Combobox items={recordings} value={selectedRecording}
                          onValueChange={(value) => setSelectedRecording(value ?? "")}>
                    <ComboboxInput placeholder={"Select a recording..."}/>
                    <ComboboxContent>
                        <ComboboxEmpty>No recordings found.</ComboboxEmpty>
                        <ComboboxList>
                            {(item) => (
                                <ComboboxItem key={item}
                                              value={item}>{item.match(/\d{4}-\d{2}-\d{2}/)?.[0]}</ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>
            </div>

            <VideoPlayer>
                <VideoSkin style={{width: '100%', aspectRatio: '16 / 9'}}>
                    {selectedStreamer && selectedRecording && (
                        <Video src={`/api/recordings/${selectedStreamer}/${selectedRecording}`}
                               playsInline/>
                    )}
                </VideoSkin>
            </VideoPlayer>
        </div>);
}