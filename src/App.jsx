import React, { useState } from "react";
import {
  TextField,
  Button,
  IconButton,
  Card,
  CardContent,
} from "@mui/material";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (!name.trim() || !amount || amount <= 0) return;
    const newExpense = { id: Date.now(), name, amount: parseFloat(amount) };
    setExpenses([newExpense, ...expenses]);
    setName("");
    setAmount("");
  };

  const deleteExpense = (id) => setExpenses(expenses.filter((e) => e.id !== id));
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold mb-8 ">Expense Tracker</h1>

      <Card className="bg-gray-800 w-full max-w-md shadow-lg rounded-2xl p-4">
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <TextField
              className="bg-white rounded-md"
              label="Expense Name"
              variant="outlined"
              size="small"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />
            <TextField
              label="Amount"
              type="number"
              variant="outlined"
              size="small"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              fullWidth
            />
          </div>

          <Button
            variant="contained"
            onClick={addExpense}
            className="!bg-blue-600 hover:!bg-blue-500 text-white"
          >
            Add Expense
          </Button>

          {expenses.length > 0 ? (
            <div className="mt-4 space-y-3">
              {expenses.map((e) => (
                <div
                  key={e.id}
                  className="flex justify-between items-center bg-gray-300 px-4 py-2 rounded-md"
                >
                  <span className="font-medium">{e.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-green-400 font-semibold">
                      ₹{e.amount.toFixed(2)}
                    </span>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => deleteExpense(e.id)}
                    >
                      {/* ✅ Replace DeleteIcon with SVG */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 text-red-500"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M9 3v1H4v2h16V4h-5V3H9zm2 5h2v10h-2V8zm-4 0h2v10H7V8zm8 0h2v10h-2V8z" />
                      </svg>
                    </IconButton>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center mt-4">No expenses yet 💸</p>
          )}

          <div className="border-t border-gray-600 mt-6 pt-4 flex justify-between">
            <span className="text-gray-300">Total:</span>
            <span className="text-green-400 font-bold text-lg">
              ₹{total.toFixed(2)}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}