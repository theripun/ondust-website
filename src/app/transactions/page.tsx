"use client";

import Image from "next/image";
import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";

// Sample transaction data
const transactionData = [
  {
    id: 1,
    date: "2024-04-15",
    refNo: "TXN-001",
    category: "Salary",
    particulars: "Monthly Salary",
    mode: "Bank Transfer",
    toFrom: "ABC Corp",
    amountOut: "",
    amountIn: "50,000.00",
    balance: "50,000.00",
    intlRefNo: "INT-1234567890"
  },
  {
    id: 2,
    date: "2024-04-20",
    refNo: "TXN-002",
    category: "Shopping",
    particulars: "Grocery Shopping",
    mode: "Credit Card",
    toFrom: "SuperMart",
    amountOut: "2,500.00",
    amountIn: "",
    balance: "47,500.00",
    intlRefNo: "INT-1234567891"
  },
  {
    id: 3,
    date: "2024-04-25",
    refNo: "TXN-003",
    category: "Utility",
    particulars: "Electricity Bill",
    mode: "Online Payment",
    toFrom: "Power Corp",
    amountOut: "1,200.00",
    amountIn: "",
    balance: "46,300.00",
    intlRefNo: "INT-1234567892"
  },
  {
    id: 4,
    date: "2024-05-05",
    refNo: "TXN-004",
    category: "Investment",
    particulars: "Stock Purchase",
    mode: "Bank Transfer",
    toFrom: "Broker Inc",
    amountOut: "10,000.00",
    amountIn: "",
    balance: "36,300.00",
    intlRefNo: "INT-1234567893"
  },
  {
    id: 5,
    date: "2024-05-12",
    refNo: "TXN-005",
    category: "Dividend",
    particulars: "Quarterly Dividend",
    mode: "Bank Transfer",
    toFrom: "XYZ Ltd",
    amountOut: "",
    amountIn: "1,500.00",
    balance: "37,800.00",
    intlRefNo: "INT-1234567894"
  },
  {
    id: 6,
    date: "2024-05-20",
    refNo: "TXN-006",
    category: "Rent",
    particulars: "Monthly Rent Payment",
    mode: "Bank Transfer",
    toFrom: "Landlord",
    amountOut: "15,000.00",
    amountIn: "",
    balance: "22,800.00",
    intlRefNo: "INT-1234567895"
  },
  {
    id: 7,
    date: "2024-05-28",
    refNo: "TXN-007",
    category: "Interest",
    particulars: "Savings Interest",
    mode: "Bank Credit",
    toFrom: "Bank",
    amountOut: "",
    amountIn: "250.00",
    balance: "23,050.00",
    intlRefNo: "INT-1234567896"
  }
];

// Transaction categories with their colors
const categoryColors: Record<string, string> = {
  "Salary": "bg-emerald-500",
  "Shopping": "bg-purple-500",
  "Utility": "bg-blue-500",
  "Investment": "bg-amber-500",
  "Dividend": "bg-green-500",
  "Rent": "bg-red-500",
  "Interest": "bg-teal-500"
};

// Interface for grouped transactions by month
interface MonthGroup {
  month: string;
  transactions: typeof transactionData;
  totalDebit: number;
  totalCredit: number;
  closingBalance: string;
}

export default function TransactionsPage() {
  const router = useRouter();
  const [selectedTransaction, setSelectedTransaction] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(transactionData);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  // Filter transactions based on search term
  useEffect(() => {
    const filtered = transactionData.filter(transaction => {
      const searchable = `${transaction.refNo} ${transaction.category} ${transaction.particulars} ${transaction.toFrom} ${transaction.intlRefNo}`.toLowerCase();
      return searchable.includes(searchTerm.toLowerCase());
    });
    
    setFilteredData(filtered);
  }, [searchTerm]);

  // Group transactions by month
  const groupedTransactions = useMemo(() => {
    const groups: MonthGroup[] = [];
    const monthMap: Record<string, {
      transactions: typeof transactionData,
      totalDebit: number,
      totalCredit: number
    }> = {};
    
    // Sort transactions by date
    const sortedData = [...filteredData].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    // Group by month
    sortedData.forEach(transaction => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
      const monthName = date.toLocaleString('default', { month: 'long', year: 'numeric' });
      
      if (!monthMap[monthKey]) {
        monthMap[monthKey] = {
          transactions: [],
          totalDebit: 0,
          totalCredit: 0
        };
      }
      
      monthMap[monthKey].transactions.push(transaction);
      
      // Calculate debits and credits
      if (transaction.amountOut) {
        monthMap[monthKey].totalDebit += parseFloat(transaction.amountOut.replace(/,/g, ''));
      }
      
      if (transaction.amountIn) {
        monthMap[monthKey].totalCredit += parseFloat(transaction.amountIn.replace(/,/g, ''));
      }
    });
    
    // Convert map to array and sort by month
    Object.entries(monthMap).forEach(([key, value]) => {
      // Get the last transaction's balance as closing balance
      const lastTransaction = value.transactions[value.transactions.length - 1];
      
      groups.push({
        month: new Date(`${key}-01`).toLocaleString('default', { month: 'long', year: 'numeric' }),
        transactions: value.transactions,
        totalDebit: value.totalDebit,
        totalCredit: value.totalCredit,
        closingBalance: lastTransaction.balance
      });
    });
    
    return groups.sort((a, b) => {
      const dateA = new Date(a.transactions[0].date);
      const dateB = new Date(b.transactions[0].date);
      return dateA.getTime() - dateB.getTime();
    });
  }, [filteredData]);

  const handleView = (id: number) => {
    setSelectedTransaction(id);
    // In a real app, you might navigate to a detailed view
    alert(`Viewing transaction ${id}`);
  };

  const handleEdit = (id: number) => {
    // In a real app, you might navigate to an edit form
    alert(`Editing transaction ${id}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2
    }).format(value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <main className="flex-1 flex flex-col max-w-[1400px] mx-auto w-full px-4 py-8 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-start text-xs font-semibold text-gray-300 mb-1">INTELLARIS PRIVATE LIMITED</h1>
            <h2 className="text-2xl font-bold mb-1">MONETARY FLOW STATEMENT</h2>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-8"
              />
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4 absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            <button className="px-3 py-1.5 text-xs bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center justify-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Transaction
            </button>
          </div>
        </div>
        
        <div className="bg-black rounded-xl border border-white/10 overflow-hidden shadow-xl">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-900 text-[10px] uppercase tracking-wider">
                      <th className="px-3 py-2.5 text-left font-semibold">Date</th>
                      <th className="px-3 py-2.5 text-left font-semibold">Ref No.</th>
                      <th className="px-3 py-2.5 text-left font-semibold">Category</th>
                      <th className="px-3 py-2.5 text-left font-semibold">Particulars</th>
                      <th className="px-3 py-2.5 text-left font-semibold">Mode</th>
                      <th className="px-3 py-2.5 text-left font-semibold">To/From</th>
                      <th className="px-3 py-2.5 text-right font-semibold">Amount Out (₹)</th>
                      <th className="px-3 py-2.5 text-right font-semibold">Amount In (₹)</th>
                      <th className="px-3 py-2.5 text-right font-semibold">Balance (₹)</th>
                      <th className="px-3 py-2.5 text-left font-semibold">Intl Ref No.</th>
                      <th className="px-3 py-2.5 text-center font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {groupedTransactions.length > 0 ? (
                      groupedTransactions.map((group, groupIndex) => (
                        <React.Fragment key={`month-${groupIndex}`}>
                          {/* Month header */}
                          <tr className="bg-gray-800">
                            <td colSpan={11} className="px-3 py-1.5 text-xs font-semibold text-white">
                              {group.month}
                            </td>
                          </tr>
                          
                          {/* Transactions for the month */}
                          {group.transactions.map((transaction) => (
                            <tr 
                              key={transaction.id} 
                              className="hover:bg-gray-900 transition-colors"
                            >
                              <td className="px-3 py-2 text-xs text-white uppercase">{formatDate(transaction.date)}</td>
                              <td className="px-3 py-2 text-xs font-medium text-white uppercase">{transaction.refNo}</td>
                              <td className="px-3 py-2">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium uppercase ${categoryColors[transaction.category] || 'bg-gray-500'}`}>
                                  {transaction.category}
                                </span>
                              </td>
                              <td className="px-3 py-2 text-xs text-white uppercase">{transaction.particulars}</td>
                              <td className="px-3 py-2 text-xs text-white uppercase">{transaction.mode}</td>
                              <td className="px-3 py-2 text-xs text-white uppercase">{transaction.toFrom}</td>
                              <td className="px-3 py-2 text-right text-xs font-medium text-red-400/90">
                                {transaction.amountOut && `- ₹${transaction.amountOut}`}
                              </td>
                              <td className="px-3 py-2 text-right text-xs font-medium text-emerald-400/90">
                                {transaction.amountIn && `+ ₹${transaction.amountIn}`}
                              </td>
                              <td className="px-3 py-2 text-right text-xs font-bold text-gray-300">₹{transaction.balance}</td>
                              <td className="px-3 py-2 font-mono text-[10px] text-gray-500">{transaction.intlRefNo}</td>
                              <td className="px-3 py-2">
                                <div className="flex justify-center gap-1.5">
                                  <button 
                                    onClick={() => handleView(transaction.id)}
                                    className="p-1.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded transition-colors"
                                    aria-label="View"
                                  >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                  </button>
                                  <button 
                                    onClick={() => handleEdit(transaction.id)}
                                    className="p-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 rounded transition-colors"
                                    aria-label="Edit"
                                  >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                          
                          {/* Month summary row */}
                          <tr className="bg-gray-900/50 border-t border-gray-700">
                            <td colSpan={6} className="px-3 py-2 text-xs font-medium text-gray-300 text-right">
                              DC/CR and Closing Balance =
                            </td>
                            <td className="px-3 py-2 text-right text-xs font-medium text-red-400/90">
                              - ₹{formatNumber(group.totalDebit)}
                            </td>
                            <td className="px-3 py-2 text-right text-xs font-medium text-emerald-400/90">
                              + ₹{formatNumber(group.totalCredit)}
                            </td>
                            <td className="px-3 py-2 text-right text-xs font-bold text-gray-300">
                              ₹{group.closingBalance}
                            </td>
                            <td colSpan={2}></td>
                          </tr>
                        </React.Fragment>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={11} className="px-3 py-6 text-center text-gray-400 text-xs">
                          No transactions found matching your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              
              <div className="bg-gray-900 px-3 py-2 flex items-center justify-between border-t border-gray-800">
                <div className="text-xs text-gray-400">
                  Showing <span className="font-medium">{filteredData.length}</span> of <span className="font-medium">{transactionData.length}</span> transactions
                </div>
                <div className="flex gap-1.5">
                  <button className="px-2 py-0.5 text-xs bg-white/10 hover:bg-white/20 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>Previous</button>
                  <button className="px-2 py-0.5 text-xs bg-blue-600 hover:bg-blue-700 rounded transition-colors">Next</button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}