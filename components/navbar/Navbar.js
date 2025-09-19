import styles from "./Navbar.module.css";
import Image from "next/image";
import logo from "../../assets/logo.png";

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logobar}>
                <Image src={logo} alt="Logo" width={50} height={50} />
                <div className={styles.logo}>Pokestimo</div>
            </div>
            <ul className={styles.navLinks}>
                <li><a href="/">Inicio</a></li>
                <li><a href="/">Planos</a></li>
                <li><a href="/about">Sobre</a></li>
                <li><a href="/contact">Patreon</a></li>
            </ul>
        </nav>
    );
}