import studentDashboardData from "../data/studentData";
import type { NameType } from "../types/NameType";

const student: NameType = studentDashboardData.student;

function StudentProfile() {
  return (
    <div className="bg-gray-100 flex items-start justify-center pt-20 pb-10">
      <div className="bg-white shadow-2xl rounded-3xl max-w-5xl w-full flex flex-row">
        <div className="bg-blue-100 flex flex-col items-center justify-around p-8 md:w-1/3">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Student Profile
          </h1>
          <img
            src={student.imgUrl}
            alt="student_img"
            className="h-80 w-80 rounded-3xl object-cover border-4 border-white shadow-lg"
          />
        </div>

        <div className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {student.name}
          </h1>

          <p className="text-gray-500 mb-6">
            {student.branch} - Semester {student.semester}
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Roll No</p>
              <p className="font-semibold">{student.rollNo}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Course</p>
              <p className="font-semibold">{student.course}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Branch</p>
              <p className="font-semibold">{student.branch}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">College</p>
              <p className="font-semibold">{student.college}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Attendance</p>
              <p className="font-semibold">{student.attendance}%</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">CGPA</p>
              <p className="font-semibold">{student.cgpa}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Email</p>
              <p className="font-semibold break-all">{student.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;
