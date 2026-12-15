import {Outlet} from "react-router-dom";
import {Nav} from "@/components/layout/Nav";

export function MainLayout() {
    return (
        <>
            <Nav/>
            <main className="mx-auto min-h-[calc(100dvh-6.25rem)] max-w-7xl px-3 py-5 sm:min-h-[calc(100vh-4rem)] sm:px-6 sm:py-8 lg:px-8 lg:py-10">
                <Outlet/>
            </main>
        </>
    );
}
