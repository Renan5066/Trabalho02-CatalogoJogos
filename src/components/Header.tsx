import React from 'react';

const Header: React.FC = () => {
    return (
        <header style={{
            backgroundColor: '#282c34',
            padding: '20px',
            color: 'white',
            textAlign: 'center'
        }}>
            <h1>🎮 Catálogo de Jogos PS2 💿</h1>
        </header>
    );
};

export default Header;