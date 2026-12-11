import React, { memo, PropsWithChildren } from "react";
import { Header } from "./Header";
import Main from "./Main";
import Footer from "./Footer";
import { Aside } from "./Aside";
import { AsideAd1 } from "@components/AsideAd1.tsx";

export const Layout: React.FC<PropsWithChildren> = memo(({ children }) => {
    return (
        <div
            className="scroll-container flex flex-col h-screen overflow-auto overflow-x-hidden bg-app"
        >
            <Header />

            <Main>
                <div className="relative layout-shell">
                    <div className="layout-ad-primary">
                        <AsideAd1 />
                    </div>

                    <div className="layout-content">
                        {children}
                    </div>

                    <Aside />
                </div>
            </Main>

            <Footer />
        </div>
    );
});
