import React, { Suspense } from "react";
import Team from "@/components/Team/Team";

import { Metadata } from 'next'
 
export const metadata: Metadata = {
  title: 'HackIllinois | Team',
}

const Page = () => {
    return (
        <>
            {/* Reading the year from the URL needs a Suspense boundary to build */}
            <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
                <Team />
            </Suspense>
        </>
    );
};

export default Page;
