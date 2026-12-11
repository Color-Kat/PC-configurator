import { AsideAd2 } from "@components/AsideAd2.tsx";
import { AsideAd3 } from "@components/AsideAd3.tsx";
import { memo } from "react";

export const Aside = memo(() => {
    return (
        <aside
            className="layout-ad-secondary flex flex-col"
            style={{ height: "max-content" }}
        >
            <AsideAd2 />

            <AsideAd3 />
        </aside>
    );
});
