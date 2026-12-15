import {errorMessage} from "@/api/errors.ts";
import type {Streamer} from "@twitchviewer/shared/src/types.ts";
import i18n from "@/i18n";

export async function getStreamers(): Promise<Streamer[]> {
    const response = await fetch("/api/streamers");
    if (!response.ok) throw new Error(await errorMessage(response, i18n.t("errors.loadStreamers")));
    return response.json();
}

export async function addStreamer(channelName: string): Promise<{ channelName: string }> {
    const response = await fetch("/api/streamers", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({channelName}),
    });
    if (!response.ok) throw new Error(await errorMessage(response, i18n.t("errors.addStreamer")));
    return response.json();
}

export async function deleteStreamer(channelName: string): Promise<{ channelName: string }> {
    const response = await fetch("/api/streamers", {
        method: "DELETE",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({channelName}),
    });
    if (!response.ok) throw new Error(await errorMessage(response, i18n.t("errors.deleteStreamer")));
    return response.json();
}
