"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Toaster } from "sonner";
import { CustomCursor } from "@/components/experience/custom-cursor";
import { Preloader } from "@/components/experience/preloader";
import { SmoothScroll, ScrollToTop } from "@/components/experience/smooth-scroll";
import { ScrollProgress } from "@/components/experience/scroll-progress";
import { CartDrawer } from "@/features/cart/cart-drawer";
import { SearchModal } from "@/features/search/search-modal";
import { FloatingCTA } from "@/components/layout/floating-cta";

export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 60_000, refetchOnWindowFocus: false },
        },
      })
  );

  return (
    <QueryClientProvider client={client}>
      <SmoothScroll>
        <ScrollToTop />
        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        {children}
        <CartDrawer />
        <SearchModal />
        <FloatingCTA />
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1C1C1C",
              border: "1px solid rgba(212,175,55,0.25)",
              color: "#FCFBF8",
            },
          }}
        />
      </SmoothScroll>
    </QueryClientProvider>
  );
}
