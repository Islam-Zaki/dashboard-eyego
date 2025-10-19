"use client";

import { SessionProvider } from "next-auth/react";
import { StoreProvider } from "./StoreProvider";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function Providers({ children }: Props) {
  return (
    <SessionProvider>
      <StoreProvider>
        {children}
      </StoreProvider>
    </SessionProvider>
  );
}
