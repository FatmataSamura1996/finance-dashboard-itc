import { FaFileInvoiceDollar } from "react-icons/fa";
import { IoMdArrowDropright } from "react-icons/io";
import Pot from "./pot";

const Pots = () => {
    return (
        <div className="w-fill bg-white rounded-lg p-6">
            <div className="flex justify-between item-center">
                <h1 className="font-semibold text-lg">Pots</h1>
                <div className="text-gray-400 flex gap-2">
                    See Details
                    <IoMdArrowDropright size={24} className=" text-gray-700" />
                </div>
            </div>

            <div className="flex mt-3 gap-4">
                <div className="w-1/2 bg-gray-200 flex gap-3 items-center p-6 rounded-lg">
                    <div>
                        <FaFileInvoiceDollar className="text-teal-500" size={34} />
                    </div>
                    <div>
                        <p className="text-gray-500">Total saved</p>
                        <p className="text-4xl font-bold">$850</p>
                    </div>
                </div>

                <div className="w-1/2 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Pot title="saving" price={159} className="border-green-700" />
                    <Pot title="Gifts" price={40} className="border-cyan-500" />
                    <Pot title="Current Ticket" price={110} className="border-brown-700" />
                    <Pot title="New Laptop" price={10} className="border-yellow-600" />
                </div>
            </div>
        </div>
    )
}

export default Pots