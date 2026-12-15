import {readFile, readdir} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(root, "src");
const locales = ["uk", "en"];
const namespaces = ["common", "home", "streamer", "watch", "settings"];
const pluralCategories = {uk: ["one", "few", "many", "other"], en: ["one", "other"]};
const pluralSuffix = /_(zero|one|two|few|many|other)$/;
const usedKeys = new Set();

async function sourceFiles(directory) {
    const entries = await readdir(directory, {withFileTypes: true});
    const files = [];
    for (const entry of entries) {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory()) {
            if (entry.name !== "locales" && entry.name !== "test") files.push(...await sourceFiles(file));
        } else if (/\.(ts|tsx)$/.test(entry.name) && !/\.(test|spec)\./.test(entry.name)) {
            files.push(file);
        }
    }
    return files;
}

function flatten(value, prefix = "", result = new Set()) {
    for (const [key, child] of Object.entries(value)) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        if (child && typeof child === "object" && !Array.isArray(child)) flatten(child, fullKey, result);
        else result.add(fullKey);
    }
    return result;
}

function normalizedKey(key) {
    return key.replace(pluralSuffix, "");
}

const files = await sourceFiles(sourceRoot);
for (const file of files) {
    const contents = await readFile(file, "utf8");
    for (const match of contents.matchAll(/['"]([A-Za-z][\w]*(?:\.[\w]+)+)['"]/g)) {
        usedKeys.add(normalizedKey(match[1]));
    }
}

let failed = false;
const catalogs = new Map();
for (const language of locales) {
    const localeKeys = new Map();
    for (const namespace of namespaces) {
        const file = path.join(sourceRoot, "locales", language, `${namespace}.json`);
        let contents;
        try {
            contents = JSON.parse(await readFile(file, "utf8"));
        } catch (error) {
            console.error(`[i18n] Could not read ${language}/${namespace}.json: ${error.message}`);
            failed = true;
            continue;
        }
        const keys = flatten(contents);
        localeKeys.set(namespace, keys);
        for (const key of keys) {
            if (!usedKeys.has(normalizedKey(key))) {
                console.error(`[i18n] Unused translation key: ${language}/${namespace}.${key}`);
                failed = true;
            }
        }

        const bases = new Set([...keys].map(normalizedKey));
        for (const base of bases) {
            const presentCategories = [...pluralSuffixAll(keys, base)];
            if (!presentCategories.length) continue;
            for (const category of pluralCategories[language]) {
                if (!keys.has(`${base}_${category}`)) {
                    console.error(`[i18n] Missing ${category} plural form: ${language}/${namespace}.${base}`);
                    failed = true;
                }
            }
            for (const category of presentCategories) {
                if (!pluralCategories[language].includes(category)) {
                    console.error(`[i18n] Unsupported ${category} plural form: ${language}/${namespace}.${base}`);
                    failed = true;
                }
            }
        }
    }
    catalogs.set(language, localeKeys);
}

function* pluralSuffixAll(keys, base) {
    for (const category of ["zero", "one", "two", "few", "many", "other"]) {
        if (keys.has(`${base}_${category}`)) yield category;
    }
}

for (const namespace of namespaces) {
    const ukKeys = catalogs.get("uk")?.get(namespace) ?? new Set();
    const enKeys = catalogs.get("en")?.get(namespace) ?? new Set();
    const ukBases = new Set([...ukKeys].map(normalizedKey));
    const enBases = new Set([...enKeys].map(normalizedKey));
    for (const key of ukBases) {
        if (!enBases.has(key)) {
            console.error(`[i18n] Missing English key: ${namespace}.${key}`);
            failed = true;
        }
    }
    for (const key of enBases) {
        if (!ukBases.has(key)) {
            console.error(`[i18n] Missing Ukrainian key: ${namespace}.${key}`);
            failed = true;
        }
    }
}

if (failed) process.exit(1);
console.log(`[i18n] ${usedKeys.size} referenced keys checked across Ukrainian and English catalogs.`);
