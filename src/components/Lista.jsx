/* eslint-disable react/prop-types */
export const Lista = ({ items }) => {
    return(
        <ul>
            {
                items.map((item, index) => (
                    <Item key={index} posicao={index} palavra={item} />
                ))
            }
        </ul>
    );
}

export const Item = ({ palavra, posicao }) => {
    return(
        <li>{posicao} - {palavra}</li>
    );
}