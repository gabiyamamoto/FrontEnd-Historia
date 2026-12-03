import { ptBR } from "@clerk/localizations";
import { ClerkProvider } from "@clerk/nextjs";
import { Bodoni_Moda, DM_Sans } from "next/font/google";
import Toaster from "@/components/Toaster";
import "./globals.css";

const didone = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--fonte-didone",
  weight: ["400", "500", "700", "900"],
});
const dm = DM_Sans({ subsets: ["latin"], variable: "--fonte-dm" });

export const metadata = {
  title: "História — Portal da Disciplina · SENAI Valinhos",
  description:
    "Portal educacional de História para estudantes do Ensino Médio.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider localization={ptBR}>
      <html lang="pt-BR" className={`${didone.variable} ${dm.variable}`}>
        <body>
          {children}
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
