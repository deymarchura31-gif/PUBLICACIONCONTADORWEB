import { useState } from 'react';

function Estado() {
    const [contador, setContador] = useState(0);

    const sumar = () => {
        setContador((prev) => prev + 1);
    };

    const restar = () => {
        setContador((prev) => prev - 1);
    };

    return (
        <div>
            <h1>Contador de DEYMAR ALANOCA CHURA</h1>
            <h2>{contador}</h2>
            <button onClick={sumar}>
                Click para poder aumentar el contador
            </button>
            <button onClick={restar}>
                Click para poder restar
            </button>
        </div>
    );
}

export default Estado;