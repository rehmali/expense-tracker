function Expense({ expense, onDelete }) {
  function handleDelete() {
    // console.log(expense.unique_id);
    onDelete(expense.unique_id);
  }
  // console.log(expense.unique_id);
  return (
    <div className="expense">
      <p className="flex-1">{expense.title}</p>
      <p className="flex-0">{expense.amount}</p>
      <p className="flex-0">{expense.category}</p>
      <p className="flex-0">{new Date().toLocaleDateString()}</p>
      <button
        className="flex-0"
        style={{ backgroundColor: "#fff", border: "none" }}
      >
        <img
          src="/delete.png"
          alt="delete image"
          className="delete-icon"
          onClick={handleDelete}
        />
      </button>
    </div>
  );
}

export default Expense;
