import Botao from "@/components/Botao/Botao";
import styles from "./AcessoNegado.module.css";
import { main } from "motion/react-client";

export const metadata = { title: "Acesso negado - História" };

export default function AcessoNegado() {
    return (
        <main className={styles.pagina}>
            <h1>Acesso negado</h1>
            <p>Sua conta não tem permissão para acessar a área administrativa</p>
            <Botao href="/">Voltar ao portal</Botao>
        </main>
    )
}