import { useState } from "react";
import Header from "./Header";
import AddExpense from "./AddExpense";
import ExpensesList from "./ExpensesList";

import "./index.css";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [totalExpenses, setTotalExpenses] = useState(0);

  // States

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState(0);
  const [category, setCategory] = useState("Select");
  // handler Functions of Children

  function handleTitle(e) {
    setTitle(e.target.value);
  }

  function handleAmount(e) {
    setAmount(e.target.value);
  }

  function handleCategory(e) {
    setCategory(e.target.value);
  }

  function calcTotalExpenses(amount) {
    setTotalExpenses((expense) => expense + Number(amount));
  }
  // Add expeses in UI

  const handleAddExpense = function () {
    const exp = {
      title: title,
      amount: amount,
      category: category,
      unique_id: crypto.randomUUID(),
    };

    if (!title || !amount || category == "Select") return;
    setExpenses((expenses) => [...expenses, exp]);
    calcTotalExpenses(amount);
    clearFields();
  };
  const clearFields = function () {
    setTitle("");
    setCategory("Select");
    setAmount(0);
  };

  function handleDelete(id) {
    const deleteExpense = expenses.find((exp) => exp.unique_id === id);

    setTotalExpenses((total) => total - Number(deleteExpense.amount));

    setExpenses(
      expenses.filter((exp) => {
        return exp.unique_id != id;
      }),
    );
  }
  return (
    <div className="app">
      <Header totalExpenses={totalExpenses} />
      <AddExpense
        onTitle={handleTitle}
        title={title}
        onAmount={handleAmount}
        amount={amount}
        onCategory={handleCategory}
        category={category}
        onAddExpense={handleAddExpense}
      />
      <ExpensesList expenses={expenses} onDelete={handleDelete} />
    </div>
  );
}
