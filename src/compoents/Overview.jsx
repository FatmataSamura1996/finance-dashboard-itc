import MoneyCard from "./MoneyCard"
import Pots from "./Pots"
import Transactions from "./Transactions"


const Overview = () => {
    return (
        <main className='w-full px-6 py-10 bg-gray-200 overflow-y-scroll'>
            <h1 className="text-4xl font-semibold">Overview</h1>

            <div className="flex gap-4 w-full">
                <MoneyCard title='Current Balance' price={4836.20} className="default" />
                <MoneyCard title='Income' price={3814.25} />
                <MoneyCard title='Expenses' price={1700.50} />
            </div>

            <div className="mt-10 pink-400 flex gap-6">
                {/*left */}
                <div className="w-3/5">
                    <Pots />
                    <Transactions />
                </div>

                {/* Right */}
                <div className="w-2/5"> Right</div>
            </div>

        </main>
    )
}

export default Overview
