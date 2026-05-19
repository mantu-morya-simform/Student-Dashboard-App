import SubjectCard from "./SubjectCard";
import studentDashboardData from "../data/studentData";

function SubjectList() {
  const subjects = studentDashboardData.subjects;

  return (
    <div className="bg-white flex flex-col p-5 w-full shadow-2xl">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
        Subject Card
      </h1>

      <div className="flex gap-5 overflow-x-auto p-4 scrollbar-hide">
        {subjects.map((subject) => (
          <SubjectCard key={subject.id} subjectData={subject} />
        ))}
      </div>
    </div>
  );
}

export default SubjectList;
