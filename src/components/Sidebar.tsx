import Image from "next/image";
import 
{ PanelRight,
  House,
  ChartNoAxesCombined,
  Wallet,
  CircleDollarSign,
  Newspaper,
  Calculator,
  Settings 
} 
from 'lucide-react';

export const Sidebar = () => {
    return(
        <>
            <div className="bg-neutral-950 h-full w-70">
                <div className="flex items-center justify-between p-4 text-white">
                  <Image src="/white_logo.png" className="rounded-full" alt="Crypto Dash Logo" width={30} height={30} />
                  <h1 className="mr-10">Crypto Dash</h1>
                  <PanelRight className="cursor-pointer" />
                </div>

                <div className="mt-5">
                    <input type="text" name="search" id="search" placeholder="Search..." className="bg-neutral-800 text-white p-2 rounded w-50 ml-4" />
                </div>

                <div className="mt-5 border-t-1 border-gray-800">
                    <ul className="text-gray-300 p-4 space-y-4 text-sm">
                        <li className="hover:bg-gray-900 p-2 rounded cursor-pointer flex items-center gap-3">
                          <House /> Dashboard
                        </li>
                        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer flex items-center gap-3">
                            <Wallet /> Portfolio
                        </li>
                        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer flex items-center gap-3">
                            <ChartNoAxesCombined /> Markets
                        </li>
                        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer flex items-center gap-3">
                            <CircleDollarSign /> Transactions
                        </li>
                        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer flex items-center gap-3">
                            <Newspaper /> News
                        </li>
                        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer flex items-center gap-3">
                            <Calculator /> Calculator
                        </li>
                    </ul>

                    <div className="bottom-0 mb-4 mt-20">
                        <ul className="text-gray-300 p-4 space-y-4 text-sm" >
                            <li className="hover:bg-gray-700 p-2 rounded cursor-pointer flex items-center gap-3">
                                <Settings /> Settings
                            </li>
                        </ul>
                    </div>
               </div>
            </div>
        </>
    )
}