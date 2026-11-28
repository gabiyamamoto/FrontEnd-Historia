import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Templo } from "@/components/Icones/Icones";
import styles from "./Admin.module.css";

export const metadata = { title: "Painel administrativo — História" };

export default function AdminLayout({ children }) {
  return (
    <div className={styles.painel}>
      <aside className={styles.lateral}>
        <Link href="/" className={styles.logo}>
          <Templo /> <span>História</span>
        </Link>
        <p className={styles.rotulo}>Painel administrativo</p>
        <nav aria-label="Administração">
          <Link href="/admin">Notícias</Link>
          <Link href="/admin/nova">Nova notícia</Link>
          <Link href="/">Ver site</Link>
        </nav>
        <div className={styles.usuario}>
          <UserButton />
          <span>Sua conta</span>
        </div>
      </aside>
      <main className={styles.conteudo}>{children}</main>
    </div>
  );
}
