import {Outlet} from "react-router-dom";
import {Nav} from "@/components/layout/Nav";

export function MainLayout() {
    return (
        <>
            <Nav/>
            <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
                <Outlet/>
            </main>
        </>
    );
}
