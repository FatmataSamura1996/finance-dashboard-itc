const Pot = ({ title, price, className }) => {
    return (
        <div className={`border-l-4 pl-3 ${className}`}>
            <p className="text-gray-500">{title}</p>
            <p className="mt-1 font-normal">${price}</p>
        </div>
    )
}

export default Pot
