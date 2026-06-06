import { IoMdHome } from "react-icons/io";
import { HiMiniArrowsUpDown } from "react-icons/hi2";
import { FaChartPie } from "react-icons/fa6";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import { GoNote } from "react-icons/go";

const Sidebar = () => {
  return (
    <aside className="w-[26%] bg-gray-800 h-screen sticky top-0">
      <h1 className="text-white pl-8 mt-12 text-2xl font-bold">Finance</h1>

      <ul className="mt-10 flex-col gap-6">
        <li className="px-8 py-3 bg-white mr-10 rounded-r-lg text-gray-900 font-bold border-l-6 border-teal-600 cursor-pointer flex gap-4 items-center">
          <IoMdHome size={24} />
          Overview</li>
        <li className="text-white px-8 py-3 cursor-pointer hover:bg-white hover:text-gray-900 hover:mr-10 rounded-r-lg flex gap-4 items-center">
          <HiMiniArrowsUpDown size={24} />
          Transaction</li>
        <li className="text-white px-8 py-3 cursor-pointer hover:bg-white hover:text-gray-900 hover:mr-10 rounded-r-lg flex gap-4 items-center">
          <FaChartPie size={24} />
          Budgets</li>
        <li className="text-white px-8 py-3 cursor-pointer hover:bg-white hover:text-gray-900 hover:mr-10 rounded-r-lg flex gap-4 items-center">
          <FaFileInvoiceDollar size={24} />
          Pots</li>
        <li className="text-white px-8 py-3 cursor-pointer hover:bg-white hover:text-gray-900 hover:mr-10 rounded-r-lg flex gap-4 items-center">
          <GoNote />
          Recurring Bills</li>

      </ul>
    </aside>
  )
}

export default Sidebar