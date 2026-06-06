const Transaction = ({ transaction }) => {
    console.log(transaction)
    return (
        <div className="flex justify-between items-center my-3 boder-b border-gray-2- pb-4">
            <div className="w-1/2 flex gap-2 items-center">
                <img
                    src={transaction.Image}
                    alt={transaction.name}
                    className="w-10 h-10 bg-gray-200 rounded-full" />
                <h3 className="font-bold text-lg"> {transaction.name}</h3>
            </div>

            <div className="w-1/2">
                <p className="text-xl text-right">${transaction.price}</p>
                <p className=" text-gray-500 text-right">{transaction.date}</p>
            </div>
        </div>
    )
}

export default Transaction