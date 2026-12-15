import {I18nextProvider} from "react-i18next";
import {render, screen} from "@testing-library/react";
import {describe, expect, it} from "vitest";
import {StreamCount} from "@/components/twitchviewer-ui/StreamCount";
import {createTestI18n} from "@/test/i18n";

describe("stream count pluralization", () => {
    it("renders Ukrainian one, few, many, and other forms", async () => {
        const i18n = await createTestI18n("uk");
        render(
            <I18nextProvider i18n={i18n}>
                <><span><StreamCount count={1}/></span><span><StreamCount count={2}/></span><span><StreamCount count={5}/></span><span><StreamCount count={1.5}/></span></>
            </I18nextProvider>,
        );

        expect(screen.getByText("1 запис")).toBeTruthy();
        expect(screen.getByText("2 записи")).toBeTruthy();
        expect(screen.getByText("5 записів")).toBeTruthy();
        expect(screen.getByText(`${new Intl.NumberFormat("uk").format(1.5)} запису`)).toBeTruthy();
    });

    it("renders English one and other forms", async () => {
        const i18n = await createTestI18n("en");
        render(
            <I18nextProvider i18n={i18n}>
                <><span><StreamCount count={1}/></span><span><StreamCount count={2}/></span></>
            </I18nextProvider>,
        );

        expect(screen.getByText("1 recording")).toBeTruthy();
        expect(screen.getByText("2 recordings")).toBeTruthy();
    });
});
