import {useLocation, MemoryRouter, Route, Routes} from "react-router-dom";
import {I18nextProvider} from "react-i18next";
import {render, screen, waitFor} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {LanguageSwitcher} from "@/components/layout/LanguageSwitcher";
import {createTestI18n} from "@/test/i18n";
import {languageStorageKey, resolvePreferredLanguage} from "@/locale";
import {beforeEach, describe, expect, it} from "vitest";

function CurrentPath() {
    const location = useLocation();
    return <output aria-label="Current path">{location.pathname}</output>;
}

describe("LanguageSwitcher", () => {
    beforeEach(() => {
        window.localStorage.clear();
        document.documentElement.lang = "uk";
    });

    it("changes the URL, document language, and saved preference", async () => {
        const i18n = await createTestI18n("uk");
        const user = userEvent.setup();
        render(
            <I18nextProvider i18n={i18n}>
                <MemoryRouter initialEntries={["/uk/settings"]}>
                    <Routes>
                        <Route path="/:locale/*" element={<><LanguageSwitcher/><CurrentPath/></>}/>
                    </Routes>
                </MemoryRouter>
            </I18nextProvider>,
        );

        await user.click(screen.getByRole("button", {name: "Англійська"}));

        await waitFor(() => expect(screen.getByLabelText("Current path").textContent).toBe("/en/settings"));
        expect(document.documentElement.lang).toBe("en");
        expect(document.documentElement.dir).toBe("ltr");
        expect(window.localStorage.getItem(languageStorageKey)).toBe("en");
        expect(resolvePreferredLanguage()).toBe("en");
        expect(screen.getByRole("button", {name: "English"}).getAttribute("aria-pressed")).toBe("true");
    });
});
