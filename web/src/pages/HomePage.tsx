import {Input} from "@/components/ui/input.tsx";
import {Field, FieldGroup} from "@/components/ui/field.tsx";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Button} from "@/components/ui/button.tsx";
import {type SyntheticEvent, useState} from "react";
import {useAddStreamer} from "@/hooks/useAddStreamer.ts";
import {useCurrentUser} from "@/hooks/useCurrentUser.ts";
import {toast} from "sonner";
import {StreamerCard} from "@/components/twitchviewer-ui/StreamerCard.tsx";
import {useStreamers} from "@/hooks/useStreamers.ts";
import {Skeleton} from "@/components/ui/skeleton.tsx";

export function HomePage() {

    const {data: streamers, isPending: loadingStreamers} = useStreamers();

    return (
        <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {loadingStreamers
                    ? Array.from({length: 3}, (_, i) => <Skeleton key={i} className="h-56 rounded-xl"/>)
                    : streamers?.map((s) => <StreamerCard streamer={s}/>)}
            </div>
        </>
    );
}