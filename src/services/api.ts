import { type Jogo } from "../types/Jogo";

const API_URL = "http://localhost:3001/jogos"; 

export const getJogos = async (): Promise<Jogo[]> => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Erro ao buscar jogos.");
    return response.json();
};

export const addJogo = async (novoJogo: Omit<Jogo, "id">): Promise<Jogo> => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoJogo),
    });
    if (!response.ok) throw new Error("Erro ao cadastrar jogo.");
    return response.json();
};

export const updateJogo = async (jogo: Jogo): Promise<Jogo> => {
    const response = await fetch(`${API_URL}/${jogo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jogo),
    });
    if (!response.ok) throw new Error("Erro ao editar jogo.");
    return response.json();
};

export const deleteJogo = async (id: number): Promise<void> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) throw new Error("Erro ao excluir jogo.");
};
