import type {AppLanguage} from "@/locale";

export function formatDate(value: string, language: AppLanguage): string {
    return new Intl.DateTimeFormat(language, {dateStyle: "medium"}).format(new Date(value));
}

export function formatTime(value: string, language: AppLanguage): string {
    return new Intl.DateTimeFormat(language, {hour: "2-digit", minute: "2-digit"}).format(new Date(value));
}

export function formatNumber(value: number, language: AppLanguage): string {
    return new Intl.NumberFormat(language).format(value);
}

export function formatRecordingDate(filename: string, language: AppLanguage): string {
    const date = filename.match(/\d{4}-\d{2}-\d{2}/)?.[0];
    if (!date) return filename;
    return new Intl.DateTimeFormat(language, {dateStyle: "medium"}).format(new Date(`${date}T12:00:00`));
}
