import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import Faixa from "@/components/Faixa/Faixa";
import { Cadeado } from "@/components/Icones/Icones";
import styles from "./Login.module.css";

export const metadata = { title:"Login administrativo - História"};

export default function Login () {
    return (
        <main className={styles.pagina}>
            <div className={styles.cartao}>
                <Faixa tipo="meandro" className={styles.greca}/>
                <div className={styles.corpo}>
                    <Cadeado className={styles.icone}/>
                    <h1>Login administrativo</h1>
                    <SignIn routing="path" path="/login" fallbackRedirectUrl="/admin" />
                    <Link href="/">← Voltar para o portal</Link>
                </div>
            </div>
        </main>
    );
}