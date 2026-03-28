import React, { useState } from "react";
import { Card, CardHeader, CardBody } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { X } from "lucide-react";

type Transaction = {
  id: number;
  type: "Deposit" | "Withdraw" | "Transfer" | "Funding";
  amount: number;
  sender?: string;
  receiver?: string;
  status: "Completed" | "Pending" | "Failed";
};

const PaymentSection: React.FC = () => {
  const [balance, setBalance] = useState<number>(1000); // initial wallet balance
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [amount, setAmount] = useState<number>(0);
  const [receiver, setReceiver] = useState<string>("");

  const handleDeposit = () => {
    if (amount <= 0) return alert("Enter a valid amount");

    const newTransaction: Transaction = {
      id: Date.now(),
      type: "Deposit",
      amount,
      status: "Completed",
    };

    setBalance(prev => prev + amount);
    setTransactions(prev => [newTransaction, ...prev]);
    setAmount(0);
  };

  const handleWithdraw = () => {
    if (amount <= 0 || amount > balance) return alert("Invalid amount");

    const newTransaction: Transaction = {
      id: Date.now(),
      type: "Withdraw",
      amount,
      status: "Completed",
    };

    setBalance(prev => prev - amount);
    setTransactions(prev => [newTransaction, ...prev]);
    setAmount(0);
  };

  const handleTransfer = () => {
    if (amount <= 0 || amount > balance || receiver.trim() === "")
      return alert("Invalid amount or receiver");

    const newTransaction: Transaction = {
      id: Date.now(),
      type: "Transfer",
      amount,
      sender: "You",
      receiver,
      status: "Completed",
    };

    setBalance(prev => prev - amount);
    setTransactions(prev => [newTransaction, ...prev]);
    setAmount(0);
    setReceiver("");
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <h2 className="text-xl font-bold">💰 Wallet & Payments</h2>
      </CardHeader>
      <CardBody>
        <div className="flex flex-col md:flex-row gap-4 mb-4 items-center">
          <div className="flex-1 text-lg font-semibold">
            Wallet Balance: <span className="text-green-600">${balance.toFixed(2)}</span>
          </div>

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={e => setAmount(Number(e.target.value))}
            className="border rounded px-3 py-1 w-32"
          />

          <input
            type="text"
            placeholder="Receiver (for transfer)"
            value={receiver}
            onChange={e => setReceiver(e.target.value)}
            className="border rounded px-3 py-1 w-48"
          />

          <div className="flex gap-2">
            <Button onClick={handleDeposit} className="bg-green-500 hover:bg-green-600">
              Deposit
            </Button>
            <Button onClick={handleWithdraw} className="bg-red-500 hover:bg-red-600">
              Withdraw
            </Button>
            <Button onClick={handleTransfer} className="bg-blue-500 hover:bg-blue-600">
              Transfer
            </Button>
          </div>
        </div>

        {/* Transaction history table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Amount</th>
                <th className="px-4 py-2 text-left">Sender</th>
                <th className="px-4 py-2 text-left">Receiver</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id} className="border-t">
                  <td className="px-4 py-2">{tx.type}</td>
                  <td className="px-4 py-2">${tx.amount.toFixed(2)}</td>
                  <td className="px-4 py-2">{tx.sender || "-"}</td>
                  <td className="px-4 py-2">{tx.receiver || "-"}</td>
                  <td
                    className={`px-4 py-2 font-medium ${
                      tx.status === "Completed"
                        ? "text-green-600"
                        : tx.status === "Pending"
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {tx.status}
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() =>
                        setTransactions(prev => prev.filter(t => t.id !== tx.id))
                      }
                      className="text-red-500 flex items-center gap-1"
                    >
                      <X size={14} /> Remove
                    </button>
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-gray-500">
                    No transactions yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardBody>
    </Card>
  );
};

export default PaymentSection;