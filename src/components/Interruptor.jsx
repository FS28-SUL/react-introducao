import { useState } from "react";

const Interruptor = () => {

    const [apagado, setApagado] = useState(true);

    return (
        <>
            <div className="flex gap-5">
                <button onClick={() => setApagado(!apagado)}>
                    {apagado ? "acender" : "apagar"}
                </button>
            </div>
            {
                apagado ? (
                    <img
                        src="https://img.freepik.com/vetores-gratis/lampada-realistica-isolada-de-vetor-sobre-branco_1284-41931.jpg" alt=""
                    />
                ) : (
                    <img
                        src="https://img.freepik.com/fotos-premium/lampada-de-luz-amarela-acesa-em-branco_488220-82.jpg" alt=""
                    />
                )
            }
        </>
    );
}

export default Interruptor;