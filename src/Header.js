function Header({ totalExpenses }) {
  return (
    <div className="header container">
      <article className="logo">
        <img src="/wallet.png" alt="icon" className="icon" />
        <h2>Expense Tracker</h2>
      </article>
      <article>
        <p>Total Expenses</p>
        <p className="blue">&#36; {totalExpenses}</p>
      </article>
    </div>
  );
}

export default Header;
