import React, { useState, useEffect } from 'react';
// Importação dos componentes
import Card from '../components/Card';
import Form from '../components/Form';
// Importação dos tipos
import { type Jogo, type NewJogo } from '../types/Jogo';
// Importação das funções da API (CRUD)
import { getJogos, addJogo, updateJogo, deleteJogo } from '../services/api';

const List: React.FC = () => {
    const [jogos, setJogos] = useState<Jogo[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    // Estado para armazenar o jogo que está sendo editado (ou undefined/null se for cadastro)
    const [editingJogo, setEditingJogo] = useState<Jogo | undefined>(undefined);

    // Função para buscar e recarregar a lista de jogos (READ)
    const fetchJogos = async () => {
        setLoading(true);
        try {
            const data = await getJogos();
            setJogos(data);
        } catch (error) {
            console.error("Erro ao buscar jogos:", error);
            alert('Não foi possível carregar o catálogo. Verifique se o JSON Server está rodando.');
        } finally {
            setLoading(false);
        }
    };

    // Chama a função de busca quando o componente é montado
    useEffect(() => {
        fetchJogos();
    }, []);

    // Lógica unificada para Cadastro (POST) e Edição (PUT/PATCH)
    const handleSubmit = async (data: Jogo | NewJogo) => {
        try {
            if ('id' in data) {
                // EDIÇÃO (PUT/PATCH): Se o objeto tem ID, ele existe.
                await updateJogo(data);
                alert(`Jogo "${data.titulo}" atualizado com sucesso!`);
            } else {
                // CADASTRO (POST): Se o objeto não tem ID, é novo.
                await addJogo(data);
                alert(`Jogo "${data.titulo}" cadastrado com sucesso!`);
            }
            setEditingJogo(undefined); // Limpa o estado de edição/formulário após o sucesso
            fetchJogos(); // Recarrega a lista para mostrar a atualização
        } catch (error) {
            console.error("Erro na operação CRUD:", error);
            alert('Houve um erro na operação. Consulte o console.');
        }
    };

    // Função para Exclusão (DELETE)
    const handleDelete = async (id: number) => {
        const jogoToDelete = jogos.find(j => j.id === id);
        if (!jogoToDelete) return;

        if (window.confirm(`Tem certeza que deseja excluir o jogo "${jogoToDelete.titulo}"?`)) {
            try {
                await deleteJogo(id);
                alert('Jogo excluído com sucesso!');
                // Atualiza o estado local sem precisar recarregar (otimização)
                setJogos(prev => prev.filter(jogo => jogo.id !== id));
            } catch (error) {
                console.error("Erro ao excluir jogo:", error);
                alert('Erro ao excluir jogo.');
            }
        }
    };

    // Função que o Card chama para preparar o formulário para edição
    const handleEdit = (jogo: Jogo) => {
        setEditingJogo(jogo);
    };

    // Função para limpar o formulário (volta ao modo de cadastro)
    const handleClearForm = () => {
        setEditingJogo(undefined);
    }


    return (
        <div className="container">
            {/* O Form é reutilizado para Cadastro (se editingJogo for undefined) 
        ou Edição (se editingJogo contiver um objeto Jogo) 
      */}
            <Form initialData={editingJogo} onSubmit={handleSubmit} />

            {/* Botão para limpar a edição e voltar para o cadastro, se estiver editando */}
            {editingJogo && (
                <button onClick={handleClearForm} className="btn-submit" style={{ backgroundColor: '#e0e0e0', color: '#333', marginBottom: '20px' }}>
                    Voltar ao Cadastro
                </button>
            )}

            <h2>Catálogo de Jogos PS2</h2>

            {loading ? (
                <p style={{ textAlign: 'center' }}>Carregando jogos...</p>
            ) : (
                <div className="card-grid">
                    {jogos.length > 0 ? (
                        jogos.map(jogo => (
                            <Card
                                key={jogo.id}
                                jogo={jogo}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <p style={{ gridColumn: '1 / -1', textAlign: 'center' }}>Nenhum jogo cadastrado. Comece adicionando um acima!</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default List;