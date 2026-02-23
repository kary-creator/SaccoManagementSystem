import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-60 h-screen bg-gray-900 text-white p-5">
      <h2 className="text-xl mb-6">Sacco MIS</h2>

      <ul className="space-y-4">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/clients">Clients</Link></li>
        <li><Link to="/loans">Loans</Link></li>
        <li><Link to="/reports">Reports</Link></li>
      </ul>
    </div>
  );
}
