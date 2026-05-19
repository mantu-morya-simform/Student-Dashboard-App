import studentDashboardData from "../data/studentData";
import type { NameType } from "../types/NameType";

const student: NameType = studentDashboardData.student;

function Navbar() {
  return (
    <div className="flex gap-3 justify-between p-5 h-15 text-xl text-white  bg-gray-700 w-full fixed">
      <h1>Student Dashboard</h1>
      <h2>Welcome, {student.name} 👋</h2>
    </div>
  );
}

export default Navbar;
