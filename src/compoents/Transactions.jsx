import { IoMdArrowDropright } from 'react-icons/io'
import Transaction from './Transaction'
import { useState } from "react"
import transactionData from "../data/transactions"

const Transactions = () => {
    const [transactions, setTransactions] = useState(transactionData)

    return (
        <div className='w-full bg-white rounded-lg p-6 mt-6'>
            <div className="flex justify-between items-center">
                <h1 className="font-semibold text-lg">Transactions</h1>
                <div className="text-gray-400 flex gap-2">
                    View All
                    <IoMdArrowDropright size={24} className=" text-gray-700" />
                </div>
            </div>

            <div className="mt-4">
                {transactions.map(transaction => <Transaction key={transaction.id} transaction={transaction} />)}
            </div>
        </div>
    )
}

export default Transactions