export const languageStorageKey = "twitchviewer-language";
export const supportedLanguages = ["uk", "en"] as const;
export type AppLanguage = (typeof supportedLanguages)[number];

export function appLanguage(language: string): AppLanguage {
    return language.toLowerCase().startsWith("en") ? "en" : "uk";
}

export function normalizeDetectedLanguage(language: string): AppLanguage {
    const normalized = language.toLowerCase();
    if (normalized.startsWith("uk") || normalized.startsWith("ru")) return "uk";
    if (normalized.startsWith("en")) return "en";
    return "uk";
}

export function resolvePreferredLanguage(): AppLanguage {
    if (typeof window !== "undefined") {
        const persisted = window.localStorage.getItem(languageStorageKey);
        if (persisted === "uk" || persisted === "en") return persisted;

        const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
        if (browserLanguages.some((language) => /^(uk|ru)(-|$)/i.test(language))) return "uk";
        if (browserLanguages[0]?.toLowerCase().startsWith("en")) return "en";
    }
    return "uk";
}
