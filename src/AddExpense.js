import { useState } from "react";

function AddExpense({
  onTitle,
  title,
  onAmount,
  amount,
  onCategory,
  category,
  onAddExpense,
}) {
  return (
    <div className="addExpenses container">
      <h3 style={{ paddingBottom: "10px" }}>Add New Expense </h3>
      <article className="displayFlex">
        <div>
          <p>Title</p>
          <input
            type="text"
            placeholder="Enter title"
            onChange={onTitle}
            value={title}
          />
        </div>
        <div>
          <p>Amount</p>
          <input
            type="number"
            placeholder="Enter amount"
            onChange={onAmount}
            value={amount}
          />
        </div>
        <div>
          <p>category</p>
          <select
            className="selectOptions"
            value={category}
            onChange={onCategory}
          >
            <option value="Select">Select</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Rent">Bill</option>
          </select>
        </div>

        <button
          className="btn"
          style={{ alignSelf: "end" }}
          onClick={onAddExpense}
        >
          Add Expense
        </button>
      </article>
    </div>
  );
}
export default AddExpense;
