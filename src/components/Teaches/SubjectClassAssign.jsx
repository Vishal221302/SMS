import { useState } from "react";
import { FaBookOpen, FaUsers, FaPlus, FaMinus, FaSearch, FaTimes } from "react-icons/fa";

const SubjectClassAssignment = ({ teacher, onAssignmentUpdate, onClose }) => {
  const [selectedSubjects, setSelectedSubjects] = useState(teacher.subjects || []);
  const [selectedClasses, setSelectedClasses] = useState(teacher.classes || []);
  const [subjectFilter, setSubjectFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [classFilter, setClassFilter] = useState("");
  const [levelFilter, setLevelFilter] = useState("All Levels");

  const availableSubjects = [
    { id: "math", name: "Mathematics", department: "Mathematics" },
    { id: "physics", name: "Physics", department: "Science" },
    { id: "chemistry", name: "Chemistry", department: "Science" },
    { id: "biology", name: "Biology", department: "Science" },
    { id: "english", name: "English Literature", department: "English" },
    { id: "hindi", name: "Hindi", department: "Languages" },
    { id: "history", name: "History", department: "Social Studies" },
    { id: "geography", name: "Geography", department: "Social Studies" },
    { id: "economics", name: "Economics", department: "Social Studies" },
    { id: "political", name: "Political Science", department: "Social Studies" },
    { id: "computer", name: "Computer Science", department: "Computer Science" },
    { id: "pe", name: "Physical Education", department: "Physical Education" },
    { id: "art", name: "Art & Craft", department: "Arts" },
    { id: "music", name: "Music", department: "Arts" },
  ];

  const availableClasses = [
    { id: "nursery", name: "Nursery", level: "Pre-Primary" },
    { id: "lkg", name: "LKG", level: "Pre-Primary" },
    { id: "ukg", name: "UKG", level: "Pre-Primary" },
    { id: "1", name: "Class 1", level: "Primary" },
    { id: "2", name: "Class 2", level: "Primary" },
    { id: "3", name: "Class 3", level: "Primary" },
    { id: "4", name: "Class 4", level: "Primary" },
    { id: "5", name: "Class 5", level: "Primary" },
    { id: "6", name: "Class 6", level: "Middle" },
    { id: "7", name: "Class 7", level: "Middle" },
    { id: "8", name: "Class 8", level: "Middle" },
    { id: "9", name: "Class 9", level: "Secondary" },
    { id: "10", name: "Class 10", level: "Secondary" },
    { id: "11", name: "Class 11", level: "Senior Secondary" },
    { id: "12", name: "Class 12", level: "Senior Secondary" },
  ];

  const handleSubjectToggle = (subjectName) => {
    setSelectedSubjects((prev) =>
      prev.includes(subjectName) ? prev.filter((s) => s !== subjectName) : [...prev, subjectName]
    );
  };

  const handleClassToggle = (className) => {
    setSelectedClasses((prev) =>
      prev.includes(className) ? prev.filter((c) => c !== className) : [...prev, className]
    );
  };

  const handleBulkSubjectAssign = (department, assign) => {
    const departmentSubjects = availableSubjects
      .filter((subject) => subject.department === department)
      .map((subject) => subject.name);

    if (assign) {
      setSelectedSubjects((prev) => [...new Set([...prev, ...departmentSubjects])]);
    } else {
      setSelectedSubjects((prev) => prev.filter((subject) => !departmentSubjects.includes(subject)));
    }
  };

  const handleBulkClassAssign = (level, assign) => {
    const levelClasses = availableClasses.filter((cls) => cls.level === level).map((cls) => cls.name);

    if (assign) {
      setSelectedClasses((prev) => [...new Set([...prev, ...levelClasses])]);
    } else {
      setSelectedClasses((prev) => prev.filter((cls) => !levelClasses.includes(cls)));
    }
  };

  const handleSave = () => {
    onAssignmentUpdate(teacher.id, {
      subjects: selectedSubjects,
      classes: selectedClasses,
    });
    onClose();
  };

  const filteredSubjects = availableSubjects.filter((subject) => {
    const matchesSearch = subject.name.toLowerCase().includes(subjectFilter.toLowerCase());
    const matchesDepartment = departmentFilter === "All Departments" || subject.department === departmentFilter;
    return matchesSearch && matchesDepartment;
  });

  const filteredClasses = availableClasses.filter((cls) => {
    const matchesSearch = cls.name.toLowerCase().includes(classFilter.toLowerCase());
    const matchesLevel = levelFilter === "All Levels" || cls.level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  const departments = [...new Set(availableSubjects.map((s) => s.department))];
  const levels = [...new Set(availableClasses.map((c) => c.level))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Subject & Class Assignment</h3>
          <p className="text-sm text-gray-600">
            Assign subjects and classes to {teacher.name} ({teacher.teacherId})
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full border border-blue-200">
            {teacher.department}
          </span>
        </div>
      </div>

      {/* Current Assignments Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 border rounded-lg shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <FaBookOpen className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium">Selected Subjects</span>
          </div>
          <p className="text-2xl font-bold text-blue-600">{selectedSubjects.length}</p>
        </div>
        <div className="p-4 border rounded-lg shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <FaUsers className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium">Selected Classes</span>
          </div>
          <p className="text-2xl font-bold text-green-600">{selectedClasses.length}</p>
        </div>
      </div>

      {/* Assignment Tabs */}
      <div className="w-full">
        <div className="flex border-b">
          <button
            className="flex-1 py-2 px-4 text-center font-medium border-b-2 border-blue-500 text-blue-600"
          >
            Subject Assignment
          </button>
          <button
            className="flex-1 py-2 px-4 text-center font-medium text-gray-500 hover:text-gray-700"
          >
            Class Assignment
          </button>
        </div>

        {/* Subject Assignment Tab */}
        <div className="space-y-4 mt-4">
          <div className="border rounded-lg shadow-sm">
            <div className="p-4 border-b">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h4 className="text-base font-semibold">Available Subjects</h4>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      type="text"
                      placeholder="Search subjects..."
                      value={subjectFilter}
                      onChange={(e) => setSubjectFilter(e.target.value)}
                      className="pl-10 w-48 border rounded-md py-1 px-2 text-sm"
                    />
                  </div>
                  <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                    className="w-40 border rounded-md py-1 px-2 text-sm"
                  >
                    <option value="All Departments">All Departments</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            <div className="p-4">
              {/* Bulk Actions */}
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium mb-2">Bulk Actions by Department:</p>
                <div className="flex flex-wrap gap-2">
                  {departments.map((dept) => (
                    <div key={dept} className="flex items-center gap-1">
                      <button
                        onClick={() => handleBulkSubjectAssign(dept, true)}
                        className="h-7 px-2 text-xs border rounded-md flex items-center"
                      >
                        <FaPlus className="h-3 w-3 mr-1" />
                        {dept}
                      </button>
                      <button
                        onClick={() => handleBulkSubjectAssign(dept, false)}
                        className="h-7 px-2 text-xs border rounded-md text-red-600 hover:text-red-700 flex items-center"
                      >
                        <FaMinus className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subject List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                {filteredSubjects.map((subject) => (
                  <div key={subject.id} className="flex items-center space-x-3 p-2 border rounded-lg hover:bg-gray-50">
                    <input
                      type="checkbox"
                      id={subject.id}
                      checked={selectedSubjects.includes(subject.name)}
                      onChange={() => handleSubjectToggle(subject.name)}
                      className="h-4 w-4"
                    />
                    <div className="flex-1">
                      <label htmlFor={subject.id} className="text-sm font-medium cursor-pointer">
                        {subject.name}
                      </label>
                      <p className="text-xs text-gray-500">{subject.department}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Subjects Preview */}
              {selectedSubjects.length > 0 && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-800 mb-2">Selected Subjects:</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedSubjects.map((subject) => (
                      <span key={subject} className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full flex items-center">
                        {subject}
                        <button
                          onClick={() => handleSubjectToggle(subject)}
                          className="ml-1 text-blue-600 hover:text-blue-800"
                        >
                          <FaTimes className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4 pt-4 border-t">
        <button onClick={onClose} className="px-4 py-2 border rounded-md">
          Cancel
        </button>
        <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Save Assignments
        </button>
      </div>
    </div>
  );
};

export default SubjectClassAssignment;