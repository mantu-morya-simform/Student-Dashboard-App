import type { SubjectType } from "../types/SubjectType";

type SubjectCardProps = {
  subjectData: SubjectType;
};

function SubjectCard({ subjectData }: SubjectCardProps) {
  return (
    <div className="flex-shrink-0 w-64 rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        {subjectData.subject}
      </h2>

      <div className="space-y-2 text-sm text-gray-600">
        <p>
          <span className="font-medium text-gray-800">Teacher:</span>{" "}
          {subjectData.teacher}
        </p>

        <p>
          <span className="font-medium text-gray-800">Attendance:</span>{" "}
          {subjectData.attendance}%
        </p>

        <p>
          <span className="font-medium text-gray-800">Marks:</span>{" "}
          {subjectData.marks}
        </p>

        <p>
          <span className="font-medium text-gray-800">Status:</span>{" "}
          {subjectData.status}
        </p>

        <p>
          <span className="font-medium text-gray-800">Credits:</span>{" "}
          {subjectData.credits}
        </p>

        <p>
          <span className="font-medium text-gray-800">Room:</span>{" "}
          {subjectData.roomNo}
        </p>
      </div>
    </div>
  );
}

export default SubjectCard;
