import { useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaDollarSign, FaBookOpen, FaCalendar } from "react-icons/fa";
import { DashboardLayout } from "./DashboardLayout";

const FeeStructurePage = () => {
  const mockFeeStructures = [
    {
      id: "1",
      className: "Class 1-A",
      grade: "1",
      academicYear: "2024-25",
      fees: {
        tuitionFee: 15000,
        admissionFee: 5000,
        examFee: 1000,
        libraryFee: 500,
        sportsFee: 800,
        labFee: 0,
        transportFee: 3000,
        miscellaneous: 700,
      },
      totalFee: 26000,
      status: "active",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      className: "Class 5-B",
      grade: "5",
      academicYear: "2024-25",
      fees: {
        tuitionFee: 18000,
        admissionFee: 5000,
        examFee: 1200,
        libraryFee: 600,
        sportsFee: 1000,
        labFee: 1500,
        transportFee: 3000,
        miscellaneous: 700,
      },
      totalFee: 31000,
      status: "active",
      createdAt: "2024-01-15",
    },
  ];

  const [feeStructures, setFeeStructures] = useState(mockFeeStructures);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedStructure, setSelectedStructure] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    className: "",
    grade: "",
    academicYear: "2024-25",
    tuitionFee: "",
    admissionFee: "",
    examFee: "",
    libraryFee: "",
    sportsFee: "",
    labFee: "",
    transportFee: "",
    miscellaneous: "",
  });

  const resetForm = () => {
    setFormData({
      className: "",
      grade: "",
      academicYear: "2024-25",
      tuitionFee: "",
      admissionFee: "",
      examFee: "",
      libraryFee: "",
      sportsFee: "",
      labFee: "",
      transportFee: "",
      miscellaneous: "",
    });
  };

  const handleAddStructure = () => {
    const fees = {
      tuitionFee: Number(formData.tuitionFee) || 0,
      admissionFee: Number(formData.admissionFee) || 0,
      examFee: Number(formData.examFee) || 0,
      libraryFee: Number(formData.libraryFee) || 0,
      sportsFee: Number(formData.sportsFee) || 0,
      labFee: Number(formData.labFee) || 0,
      transportFee: Number(formData.transportFee) || 0,
      miscellaneous: Number(formData.miscellaneous) || 0,
    };

    const totalFee = Object.values(fees).reduce((sum, fee) => sum + fee, 0);

    const newStructure = {
      id: Date.now().toString(),
      className: formData.className,
      grade: formData.grade,
      academicYear: formData.academicYear,
      fees,
      totalFee,
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    };

    setFeeStructures([...feeStructures, newStructure]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditStructure = () => {
    if (!selectedStructure) return;

    const fees = {
      tuitionFee: Number(formData.tuitionFee) || 0,
      admissionFee: Number(formData.admissionFee) || 0,
      examFee: Number(formData.examFee) || 0,
      libraryFee: Number(formData.libraryFee) || 0,
      sportsFee: Number(formData.sportsFee) || 0,
      labFee: Number(formData.labFee) || 0,
      transportFee: Number(formData.transportFee) || 0,
      miscellaneous: Number(formData.miscellaneous) || 0,
    };

    const totalFee = Object.values(fees).reduce((sum, fee) => sum + fee, 0);

    const updatedStructures = feeStructures.map((structure) =>
      structure.id === selectedStructure.id
        ? {
            ...structure,
            className: formData.className,
            grade: formData.grade,
            academicYear: formData.academicYear,
            fees,
            totalFee,
          }
        : structure
    );

    setFeeStructures(updatedStructures);
    setIsEditDialogOpen(false);
    setSelectedStructure(null);
    resetForm();
  };

  const handleDeleteStructure = (id) => {
    setFeeStructures(feeStructures.filter((structure) => structure.id !== id));
  };

  const openEditDialog = (structure) => {
    setSelectedStructure(structure);
    setFormData({
      className: structure.className,
      grade: structure.grade,
      academicYear: structure.academicYear,
      tuitionFee: structure.fees.tuitionFee.toString(),
      admissionFee: structure.fees.admissionFee.toString(),
      examFee: structure.fees.examFee.toString(),
      libraryFee: structure.fees.libraryFee.toString(),
      sportsFee: structure.fees.sportsFee.toString(),
      labFee: structure.fees.labFee.toString(),
      transportFee: structure.fees.transportFee.toString(),
      miscellaneous: structure.fees.miscellaneous.toString(),
    });
    setIsEditDialogOpen(true);
  };

  const filteredStructures = feeStructures.filter(
    (structure) =>
      structure.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
      structure.grade.includes(searchTerm) ||
      structure.academicYear.includes(searchTerm)
  );

  const totalActiveStructures = feeStructures.filter((s) => s.status === "active").length;
  const averageFee =
    feeStructures.length > 0 ? feeStructures.reduce((sum, s) => sum + s.totalFee, 0) / feeStructures.length : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Fee Structure Management</h1>
            <p className="text-gray-600">Set and manage fee structures for different classes</p>
          </div>
          <button
            onClick={() => setIsAddDialogOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <FaPlus className="h-4 w-4" />
            Add Fee Structure
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Active Structures</h3>
              <FaBookOpen className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">{totalActiveStructures}</div>
              <p className="text-xs text-gray-500">Fee structures configured</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Average Fee</h3>
              <FaDollarSign className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">₹{averageFee.toLocaleString()}</div>
              <p className="text-xs text-gray-500">Across all classes</p>
            </div>
          </div>

          <div className="p-4 border rounded-lg shadow-sm">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium">Academic Year</h3>
              <FaCalendar className="h-4 w-4 text-gray-400" />
            </div>
            <div>
              <div className="text-2xl font-bold">2024-25</div>
              <p className="text-xs text-gray-500">Current session</p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by class, grade, or academic year..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm border rounded-md py-2 px-3 w-full"
            />
          </div>
        </div>

        {/* Fee Structures Table */}
        <div className="border rounded-lg shadow-sm">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Fee Structures</h2>
            <p className="text-sm text-gray-600">Manage fee structures for different classes and grades</p>
          </div>
          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Class
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Grade
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Academic Year
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total Fee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredStructures.map((structure) => (
                    <tr key={structure.id}>
                      <td className="px-6 py-4 whitespace-nowrap font-medium">{structure.className}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{structure.grade}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{structure.academicYear}</td>
                      <td className="px-6 py-4 whitespace-nowrap">₹{structure.totalFee.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            structure.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {structure.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditDialog(structure)}
                            className="p-2 text-gray-500 hover:text-gray-700"
                          >
                            <FaEdit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteStructure(structure.id)}
                            className="p-2 text-gray-500 hover:text-red-600"
                          >
                            <FaTrash className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Add Fee Structure Dialog */}
        {isAddDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">Add Fee Structure</h3>
                <p className="text-sm text-gray-600">Create a new fee structure for a class</p>
              </div>
              <div className="p-4 grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="className" className="block text-sm font-medium">
                      Class Name
                    </label>
                    <input
                      id="className"
                      type="text"
                      value={formData.className}
                      onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                      placeholder="e.g., Class 1-A"
                      className="w-full border rounded-md py-2 px-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="grade" className="block text-sm font-medium">
                      Grade
                    </label>
                    <select
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full border rounded-md py-2 px-3"
                    >
                      <option value="">Select grade</option>
                      {Array.from({ length: 12 }, (_, i) => (
                        <option key={i + 1} value={(i + 1).toString()}>
                          Grade {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="academicYear" className="block text-sm font-medium">
                    Academic Year
                  </label>
                  <select
                    value={formData.academicYear}
                    onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                    className="w-full border rounded-md py-2 px-3"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2025-26">2025-26</option>
                  </select>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Fee Components</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="tuitionFee" className="block text-sm font-medium">
                        Tuition Fee (₹)
                      </label>
                      <input
                        id="tuitionFee"
                        type="number"
                        value={formData.tuitionFee}
                        onChange={(e) => setFormData({ ...formData, tuitionFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="admissionFee" className="block text-sm font-medium">
                        Admission Fee (₹)
                      </label>
                      <input
                        id="admissionFee"
                        type="number"
                        value={formData.admissionFee}
                        onChange={(e) => setFormData({ ...formData, admissionFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="examFee" className="block text-sm font-medium">
                        Exam Fee (₹)
                      </label>
                      <input
                        id="examFee"
                        type="number"
                        value={formData.examFee}
                        onChange={(e) => setFormData({ ...formData, examFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="libraryFee" className="block text-sm font-medium">
                        Library Fee (₹)
                      </label>
                      <input
                        id="libraryFee"
                        type="number"
                        value={formData.libraryFee}
                        onChange={(e) => setFormData({ ...formData, libraryFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="sportsFee" className="block text-sm font-medium">
                        Sports Fee (₹)
                      </label>
                      <input
                        id="sportsFee"
                        type="number"
                        value={formData.sportsFee}
                        onChange={(e) => setFormData({ ...formData, sportsFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="labFee" className="block text-sm font-medium">
                        Lab Fee (₹)
                      </label>
                      <input
                        id="labFee"
                        type="number"
                        value={formData.labFee}
                        onChange={(e) => setFormData({ ...formData, labFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="transportFee" className="block text-sm font-medium">
                        Transport Fee (₹)
                      </label>
                      <input
                        id="transportFee"
                        type="number"
                        value={formData.transportFee}
                        onChange={(e) => setFormData({ ...formData, transportFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="miscellaneous" className="block text-sm font-medium">
                        Miscellaneous (₹)
                      </label>
                      <input
                        id="miscellaneous"
                        type="number"
                        value={formData.miscellaneous}
                        onChange={(e) => setFormData({ ...formData, miscellaneous: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t flex justify-end gap-2">
                <button
                  onClick={() => setIsAddDialogOpen(false)}
                  className="px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddStructure}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Structure
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Fee Structure Dialog */}
        {isEditDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">Edit Fee Structure</h3>
                <p className="text-sm text-gray-600">Update the fee structure details</p>
              </div>
              <div className="p-4 grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="edit-className" className="block text-sm font-medium">
                      Class Name
                    </label>
                    <input
                      id="edit-className"
                      type="text"
                      value={formData.className}
                      onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                      placeholder="e.g., Class 1-A"
                      className="w-full border rounded-md py-2 px-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="edit-grade" className="block text-sm font-medium">
                      Grade
                    </label>
                    <select
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full border rounded-md py-2 px-3"
                    >
                      <option value="">Select grade</option>
                      {Array.from({ length: 12 }, (_, i) => (
                        <option key={i + 1} value={(i + 1).toString()}>
                          Grade {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="edit-academicYear" className="block text-sm font-medium">
                    Academic Year
                  </label>
                  <select
                    value={formData.academicYear}
                    onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                    className="w-full border rounded-md py-2 px-3"
                  >
                    <option value="2024-25">2024-25</option>
                    <option value="2025-26">2025-26</option>
                  </select>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Fee Components</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="edit-tuitionFee" className="block text-sm font-medium">
                        Tuition Fee (₹)
                      </label>
                      <input
                        id="edit-tuitionFee"
                        type="number"
                        value={formData.tuitionFee}
                        onChange={(e) => setFormData({ ...formData, tuitionFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="edit-admissionFee" className="block text-sm font-medium">
                        Admission Fee (₹)
                      </label>
                      <input
                        id="edit-admissionFee"
                        type="number"
                        value={formData.admissionFee}
                        onChange={(e) => setFormData({ ...formData, admissionFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="edit-examFee" className="block text-sm font-medium">
                        Exam Fee (₹)
                      </label>
                      <input
                        id="edit-examFee"
                        type="number"
                        value={formData.examFee}
                        onChange={(e) => setFormData({ ...formData, examFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="edit-libraryFee" className="block text-sm font-medium">
                        Library Fee (₹)
                      </label>
                      <input
                        id="edit-libraryFee"
                        type="number"
                        value={formData.libraryFee}
                        onChange={(e) => setFormData({ ...formData, libraryFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="edit-sportsFee" className="block text-sm font-medium">
                        Sports Fee (₹)
                      </label>
                      <input
                        id="edit-sportsFee"
                        type="number"
                        value={formData.sportsFee}
                        onChange={(e) => setFormData({ ...formData, sportsFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="edit-labFee" className="block text-sm font-medium">
                        Lab Fee (₹)
                      </label>
                      <input
                        id="edit-labFee"
                        type="number"
                        value={formData.labFee}
                        onChange={(e) => setFormData({ ...formData, labFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="edit-transportFee" className="block text-sm font-medium">
                        Transport Fee (₹)
                      </label>
                      <input
                        id="edit-transportFee"
                        type="number"
                        value={formData.transportFee}
                        onChange={(e) => setFormData({ ...formData, transportFee: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="edit-miscellaneous" className="block text-sm font-medium">
                        Miscellaneous (₹)
                      </label>
                      <input
                        id="edit-miscellaneous"
                        type="number"
                        value={formData.miscellaneous}
                        onChange={(e) => setFormData({ ...formData, miscellaneous: e.target.value })}
                        placeholder="0"
                        className="w-full border rounded-md py-2 px-3"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t flex justify-end gap-2">
                <button
                  onClick={() => setIsEditDialogOpen(false)}
                  className="px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditStructure}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Update Structure
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default FeeStructurePage;