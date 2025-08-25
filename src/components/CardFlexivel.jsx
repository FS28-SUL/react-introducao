export const CardFlexivel = ({ children,  }) => {
    return (
        <div className="w-[300px] p-4 rounded shadow-lg">
            {children}
        </div>
    );
}

export const CardImage = ({ imagem }) => {
    return (
        <img
            src={imagem}
            alt=""
            className="block mb-[26px]"
        />
    );
}

export const CardCategoria = ({ categoria }) => {
    return (
        <div className="bg-orange-950 text-white leading-[20px] px-[10px] rounded inline-block text-xs">{categoria}</div>
    );
}

export const CardTitulo = ({ titulo }) => {
    return (
        <h2 className="text-[28px] font-bold mt-2">{titulo}</h2>
    );
}