/* eslint-disable react/prop-types */
const Modal = ({ open }) => {
    return (
        <>
            <div className={`${!open && "opacity-0 invisible"} w-full h-screen bg-black/80 fixed top-0 left-0 duration-150`}></div>
            <div className={`${!open && "opacity-0 invisible"} w-[400px] p-5 bg-white rounded-2xl fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 duration-150`}>
                Mensagem do modal
            </div>
        </>
    );
}

export default Modal;