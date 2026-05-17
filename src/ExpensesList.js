import { useState } from "react";
import Expense from "./Expense";

function ExpensesList({ expenses, onDelete }) {
  return (
    <div className="ExpenseList container">
      <h3>Expenses List</h3>
      <article className="categories">
        <p className="flex-1">Title</p>
        <p className="flex-0">expense</p>
        <p className="flex-0">category</p>
        <p className="flex-0">date</p>
        <p className="flex-0">action</p>
      </article>
      {expenses.map((exp) => (
        <Expense expense={exp} key={exp.unique_id} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default ExpensesList;
