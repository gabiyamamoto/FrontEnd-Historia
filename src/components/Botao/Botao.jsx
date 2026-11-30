import Link from "next/link";
import styles from "./Botao.module.css";

// Botão ou link com aparência de botão. variante: escuro | bordo | claro | contorno | perigo
export default function Botao({
  href,
  variante = "bordo",
  pequeno = false,
  className = "",
  children,
  ...resto
}) {
  const classes = `${styles.botao} ${styles[variante]} ${pequeno ? styles.pequeno : ""} ${className}`;
  if (href) {
    return (
      <Link href={href} className={classes} {...resto}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...resto}>
      {children}
    </button>
  );
}
