const Card = ({ imagem, categoria, titulo, invertido, link }) => {
    return (
        <div className="w-[300px]">
            <img 
                src={imagem} 
                alt="" 
                className="block mb-[26px]"
            />
            <div className="bg-orange-950 text-white leading-[20px] px-[10px] rounded inline-block text-xs">{categoria}</div>
            <h2 className="text-[28px] font-bold mt-2">{titulo}</h2>
        </div>
        // <div className="w-[300px]">
        //     <img 
        //         src={imagem} 
        //         alt="" 
        //         className="block mb-[26px]"
        //     />
        //     {
        //         invertido ? (
        //             <>
        //                 <h2 className="text-[28px] font-bold mt-2">{titulo}</h2>
        //                 <div className="bg-orange-950 text-white leading-[20px] px-[10px] rounded inline-block text-xs">{categoria}</div>
        //             </>
        //         ) : (
        //             <>
        //                 <div className="bg-orange-950 text-white leading-[20px] px-[10px] rounded inline-block text-xs">{categoria}</div>
        //                 <h2 className="text-[28px] font-bold mt-2">{titulo}</h2>
        //             </>
        //         )
        //     }
        //     {
        //         link && (
        //             <a href={link} target="_blank">Leia mais</a>
        //         )
        //     }
        // </div>
    );
}

export default Card;