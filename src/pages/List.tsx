import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Form from '../components/Form';
import { type Jogo, type NewJogo } from '../types/Jogo';
import { getJogos, addJogo, updateJogo, deleteJogo } from '../services/api';

const List: React.FC = () => {
    const [jogos, setJogos] = useState<Jogo[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [editingJogo, setEditingJogo] = useState<Jogo | undefined>(undefined);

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

    useEffect(() => {
        fetchJogos();
    }, []);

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
            setEditingJogo(undefined); 
            fetchJogos(); 
        } catch (error) {
            console.error("Erro na operação CRUD:", error);
            alert('Houve um erro na operação. Consulte o console.');
        }
    };

    
    const handleDelete = async (id: number) => {
        const jogoToDelete = jogos.find(j => j.id === id);
        if (!jogoToDelete) return;

        if (window.confirm(`Tem certeza que deseja excluir o jogo "${jogoToDelete.titulo}"?`)) {
            try {
                await deleteJogo(id);
                alert('Jogo excluído com sucesso!');
                setJogos(prev => prev.filter(jogo => jogo.id !== id));
            } catch (error) {
                console.error("Erro ao excluir jogo:", error);
                alert('Erro ao excluir jogo.');
            }
        }
    };

    const handleEdit = (jogo: Jogo) => {
        setEditingJogo(jogo);
    };

    const handleClearForm = () => {
        setEditingJogo(undefined);
    }


    return (
        <div className="container">
            
            <Form initialData={editingJogo} onSubmit={handleSubmit} />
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