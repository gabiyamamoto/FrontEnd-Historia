import styles from "./Estados.module.css";

export function Carregando({ texto = "Carregando..." }) {
  return (
    <div className={styles.caixa} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      {texto}
    </div>
  );
}

export function ErroMensagem({ erro }) {
  return (
    <div className={`${styles.caixa} ${styles.erro}`} role="alert">
      {erro?.message || "Ocorreu um erro ao carregar o conteúdo."}
    </div>
  );
}

export function Vazio({ texto = "Nenhum conteúdo encontrado." }) {
  return <div className={styles.caixa}>{texto}</div>;
}

export function AvisoFallback() {
  return (
    <p className={styles.aviso} role="status">
      Não foi possível consultar o servidor. Exibindo conteúdo de exemplo.
    </p>
  );
}

// Trata os quatro estados padrão de uma consulta.
export function Estado({ estado, children, vazio }) {
  if (estado.carregando) return <Carregando />;
  if (estado.erro) return <ErroMensagem erro={estado.erro} />;
  if (Array.isArray(estado.dados) && estado.dados.length === 0)
    return <Vazio texto={vazio} />;
  return (
    <>
      {estado.fallback && <AvisoFallback />}
      {children(estado.dados)}
    </>
  );
}
