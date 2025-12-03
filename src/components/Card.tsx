import React from 'react';
import { type Jogo } from '../types/Jogo';

interface CardProps {
    jogo: Jogo;
    onEdit: (jogo: Jogo) => void;
    onDelete: (id: number) => void;
}

const Card: React.FC<CardProps> = ({ jogo, onEdit, onDelete }) => {
    return (
        <div className="card">
            <img
                src={jogo.capaUrl}
                alt={`Capa de ${jogo.titulo}`}
                className="card-image"
                // Adiciona um tratamento de erro simples caso a URL da capa falhe
                onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/280x200?text=Capa+Indisponível';
                }}
            />
            <div className="card-body">
                <h3>{jogo.titulo}</h3>
                <p><strong>Gênero:</strong> {jogo.genero}</p>
                <p><strong>Lançamento:</strong> {jogo.lancamento}</p>

                <div className="card-actions">
                    <button onClick={() => onEdit(jogo)} className="btn-edit">
                        Editar
                    </button>
                    <button onClick={() => onDelete(jogo.id)} className="btn-delete">
                        Excluir
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Card;