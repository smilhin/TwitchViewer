import {errorMessage} from "@/api/errors.ts";
import i18n from "@/i18n";

export type Recording = { file: string; startedAt: string };

export async function getRecordings(streamer: string): Promise<Recording[]> {
    const response = await fetch(`/api/streamers/${streamer}/recordings`);
    if (!response.ok) throw new Error(await errorMessage(response, i18n.t("errors.loadRecordings")));
    return response.json();
}
