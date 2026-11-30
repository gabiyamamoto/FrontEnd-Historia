import { ptBR } from "date-fns/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { Cinzel, DM_Sans } from "next/font/google";
import Toaster from "@/components/Toaster";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", weight: ["500", "700", "900"] });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });

export const metadata = {
    title: "História — Portal da Disciplina · SENAI Valinhos",
    description:
        "Portal educacional de História para estudantes do Ensino Médio.",
}

export default function RootLayout({ children }) {
    return (
        <ClerkProvider>
            <html lang="pt-BR" className={`${cinzel.variable} ${dm.variable}`}>
                <body>
                    {children}
                    <Toaster />
                </body>
            </html>
        </ClerkProvider>
    );
}