/* eslint-disable react/prop-types */
const BoasVindas = ({nome, genero}) => {
    return (
        <>
            <h1 className="bg-black text-white">Seja bem-vind{genero.toLowerCase() == "masculino" ? "o" : "a"} {nome}</h1>
        </>
    );
}

export default BoasVindas;