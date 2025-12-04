import React, { useState, useEffect } from 'react';
import { type Jogo, type NewJogo } from '../types/Jogo';

interface FormProps {
    initialData?: Jogo; 
    onSubmit: (data: Jogo | NewJogo) => void;
}

const initialFormState: NewJogo = {
    titulo: '',
    genero: '',
    lancamento: 2000,
    capaUrl: '',
};

const Form: React.FC<FormProps> = ({ initialData, onSubmit }) => {
    const [formData, setFormData] = useState<Jogo | NewJogo>(initialData || initialFormState);

    useEffect(() => {
        setFormData(initialData || initialFormState);
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'lancamento' ? parseInt(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const isEditing = !!initialData;

    return (
        <form onSubmit={handleSubmit} className="jogo-form">
            <h2>{isEditing ? 'Editar Jogo' : 'Cadastrar Novo Jogo'}</h2>
            
            <input name="titulo" value={formData.titulo} onChange={handleChange} placeholder="Título do Jogo" required />
            <input name="genero" value={formData.genero} onChange={handleChange} placeholder="Gênero" required />
            <input
                type="number"
                name="lancamento"
                value={formData.lancamento}
                onChange={handleChange}
                placeholder="Ano de Lançamento"
                min="2000"
                max="2013"
                required
            />
            <input name="capaUrl" value={formData.capaUrl} onChange={handleChange} placeholder="URL da Capa" required />

            <button type="submit" className="btn-submit">
                {isEditing ? 'Salvar Alterações' : 'Cadastrar'}
            </button>
        </form>
    );
};

export default Form;