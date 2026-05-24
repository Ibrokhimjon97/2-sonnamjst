import type { Metadata } from "next";
import "./globals.css";
import { ContentProvider } from "@/lib/content-store";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditToolbar } from "@/components/editor/EditToolbar";
import { Inspector } from "@/components/editor/Inspector";
import { EditModeBodyClass } from "@/components/editor/EditModeBodyClass";

export const metadata: Metadata = {
  title: "2-son Namangan Tibbiyot Texnikumi",
  description:
    "Zamonaviy tibbiyot ta'limi — Hamshiralik, Akusherlik, Stomatologiya, Farmatsiya, Laborant va Profilaktika yo'nalishlari.",
  keywords: [
    "Namangan tibbiyot texnikumi",
    "tibbiyot kollej",
    "hamshiralik",
    "farmatsiya",
    "stomatologiya",
    "akusherlik",
  ],
  openGraph: {
    title: "2-son Namangan Tibbiyot Texnikumi",
    description: "Sog'liqni saqlashning kelajagi shu yerdan boshlanadi",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body>
        <ContentProvider>
          <EditModeBodyClass />
          <Header />
          <main>{children}</main>
          <Footer />
          <EditToolbar />
          <Inspector />
        </ContentProvider>
      </body>
    </html>
  );
}
