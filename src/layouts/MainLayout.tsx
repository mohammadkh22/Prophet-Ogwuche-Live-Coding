import { Link, Outlet } from "react-router";

export default function MainLayout() {
  return (
    <div>
      <nav className="flex justify-between items-center py-4 border border-b px-20">
        <h1 className="text-xl font-bold">Live Coding</h1>

        <div className="flex items-center gap-4">
          <Link to="/invoices">Invoices</Link>
          <Link to="/transactions">Transactions</Link>
        </div>
      </nav>
      <div className="px-32 py-12">
        <Outlet />
      </div>
    </div>
  );
}
