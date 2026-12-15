import {MainLayout} from "@/components/layout/MainLayout.tsx";
import {Route, Routes} from "react-router-dom";
import {HomePage} from "@/pages/HomePage.tsx";
import {SettingsPage} from "@/pages/Settings.tsx";
import {WatchPage} from "@/pages/WatchPage.tsx";
import {Toaster} from "@/components/ui/sonner.tsx";
import {StreamerPage} from "@/pages/StreamerPage.tsx";
import {LocaleRouter} from "@/components/layout/LocaleRouter.tsx";
import {Suspense} from "react";


function App() {

    return (
        <LocaleRouter>
            <Suspense fallback={null}>
                <Routes>
                    <Route path="/:locale" element={<MainLayout/>}>
                        <Route index element={<HomePage/>}/>
                        <Route path="settings" element={<SettingsPage/>}/>
                        <Route path="watch" element={<WatchPage/>}/>
                        <Route path="streamer" element={<StreamerPage/>}/>
                    </Route>
                </Routes>
                <Toaster/>
            </Suspense>
        </LocaleRouter>
    )
}

export default App
