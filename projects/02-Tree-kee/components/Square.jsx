export const Square = ({ children, isSelected, updateBoard, index }) => {
    const classIsSelected = `square ${isSelected ? 'is-selected' : ''}`

    const handleClick = () => {
        updateBoard(index)
    }
    return (
        <div onClick={handleClick} className={classIsSelected}>
            {children}
        </div>
    )
}