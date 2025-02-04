const ButtonFilter = ({onClick, btlabel}) => {
    return(
        <>
            <button className='bt_all' id='pro' onClick={onClick}>
                {btlabel}
            </button>
        </>
    )
}
export default ButtonFilter;