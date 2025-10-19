import type { ReactNode } from "react";
import { Providers } from "./providers"; // Import the new Providers component

import "./styles/globals.css";

interface Props {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en">
      <body>
        <Providers> {/* Use the Providers component here */}
          <section>
            <main>{children}</main>
          </section>
        </Providers>
      </body>
    </html>
  );
}
