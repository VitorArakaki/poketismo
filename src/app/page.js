"use client";

import { useState, useEffect } from "react";
import Navbar from "../../components/navbar/Navbar";
import styles from "./page.module.css";

// Função para buscar dados no servidor
async function fetchInitialData() {
  return {
    initialVotingType: "Fibonacci",
  };
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [votingName, setVotingName] = useState("");
  const [userName, setUserName] = useState("");
  const [votingType, setVotingType] = useState("Fibonacci");

  useEffect(() => {
    fetchInitialData().then(({ initialVotingType }) => {
      setVotingType(initialVotingType);
    });
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    if (isModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const handleOutsideClick = (e) => {
    if (e.target.classList.contains(styles.modal)) {
      closeModal();
    }
  };

  const handleCreateVoting = () => {
    console.log("Nome da votação:", votingName);
    console.log("Tipo de votação:", votingType);
    closeModal();
  };

  return (
    <>
      <Navbar />
      <div className={styles.page}>
        <main className={styles.main}>
          <div className={styles.about}>
            <div className={styles.aboutItems}>
              <div>
                <span className={styles.aboutText}>O Poketismo surgiu para facilitar e agilizar processos de planejamento e levantamento de requisitos de seus usuários, de forma completa e gratuíta para todas sua funções. O projeto possui serviços pagos, porém suas funcionalidades são todas</span><span className={styles.highlight}> gratuítas</span>
              </div>
            </div>
          </div>
          <button onClick={openModal} className={styles.button}>
            Criar votação
          </button>

          {isModalOpen && (
            <div className={styles.modalConfig} onClick={handleOutsideClick}>
              <div className={styles.modalContent}>
                <h2>Criar Votação</h2>
                <label className={styles.labelConfig}>
                  Nome da votação:
                </label>
                <input
                  type="text"
                  className={styles.inputConfig}
                  value={votingName}
                  placeholder="Nome da votação"
                  onChange={(e) => setVotingName(e.target.value)}
                />
                <label className={styles.labelConfig}>
                  Seu nome:
                </label>
                <input
                  type="text"
                  className={styles.inputConfig}
                  value={userName}
                  placeholder="Seu nome"
                  onChange={(e) => setUserName(e.target.value)}
                />
                <label className={styles.labelConfig}>
                  Tipo de modelo:
                </label>
                <select
                  value={votingType}
                  className={styles.selectConfig}
                  onChange={(e) => setVotingType(e.target.value)}
                  defaultChecked="Fibonacci"
                >
                  <option value="Tamanho">Tamanho</option>
                  <option value="Fibonacci">Fibonacci</option>
                  <option value="Customizado">Customizado</option>
                </select>
                <button className={styles.okButton} onClick={handleCreateVoting}>Criar</button>
                <button className={styles.cancelButton} onClick={closeModal}>Cancelar</button>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}