const MoneyCard = ({ title, price, className }) => {
    return (
        <div className={`py-8 px-6 shadow-xl rounded-lg flex-1 ${className === "default" ? "bg-gray-900" : "bg-white"}`}>
            <h2
                className={`${className === "default" ? "text-gray-200" : "text-gray-500"}`}>
                {title}
            </h2>
            <p className={`text-4xl mt-5 font-bold ${className === "default" ? "text-white" : ""} text-4xlmt-5 font-bold`}>
                ${`${price.toFixed(2)}`}
            </p>
        </div>
    )
}

export default MoneyCard