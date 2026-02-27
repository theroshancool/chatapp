'use client';

import { useAuth } from "@clerk/nextjs";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";


if (!process.env.NEXT_PUBLIC_CONVEX_URL) {
    throw new Error("missing NEXT_PUBLIC_CONVEX_URL in your .env file");
}

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL);

function ConvexClientProvider({ children }: {children: React.ReactNode }){
    return(
        <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
            {children}
        </ConvexProviderWithClerk>
    )
}

// function ConvexClientProvider({ children }: { children: React.ReactNode }) {
//   const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

//   if (!convexUrl) {
//     throw new Error("NEXT_PUBLIC_CONVEX_URL is not defined");
//   }

//   const convex = new ConvexReactClient(convexUrl);

//   return (
//     <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
//       {children}
//     </ConvexProviderWithClerk>
//   );
// }

export default ConvexClientProvider;