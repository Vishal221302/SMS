import { useState } from "react";
import { FiCalendar, FiUpload } from "react-icons/fi";

const AddTeacherForm = ({ onSubmit, onCancel, initialData, isEdit = false }) => {
  const [formData, setFormData] = useState({
    // Personal Details
    fullName: initialData?.name || "",
    dateOfBirth: initialData?.dateOfBirth ? new Date(initialData.dateOfBirth) : undefined,
    gender: initialData?.gender || "",
    nationality: initialData?.nationality || "",
    aadhaarNumber: initialData?.aadhaarNumber || "",
    bloodGroup: initialData?.bloodGroup || "",

    // Contact Information
    permanentAddress: initialData?.permanentAddress || "",
    currentAddress: initialData?.currentAddress || "",
    phone: initialData?.phone || "",
    email: initialData?.email || "",
    emergencyContact: initialData?.emergencyContact || "",

    // Professional Details
    employeeId: initialData?.teacherId || "",
    department: initialData?.department || "",
    designation: initialData?.designation || "",
    qualification: initialData?.qualification || "",
    experience: initialData?.experience || "",
    specialization: initialData?.specialization || "",
    joinDate: initialData?.joinDate ? new Date(initialData.joinDate) : undefined,

    // Academic Assignment
    subjects: initialData?.subjects || [],
    classes: initialData?.classes || [],

    // Additional Information
    previousExperience: initialData?.previousExperience || "",
    achievements: initialData?.achievements || "",
    references: initialData?.references || "",
  });

  const [documents, setDocuments] = useState({
    resume: null,
    certificates: null,
    photograph: null,
    idProof: null,
  });

  const [selectedSubjects, setSelectedSubjects] = useState(initialData?.subjects || []);
  const [selectedClasses, setSelectedClasses] = useState(initialData?.classes || []);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showJoinDatePicker, setShowJoinDatePicker] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDocumentUpload = (documentType, file) => {
    setDocuments((prev) => ({ ...prev, [documentType]: file }));
  };

  const handleSubjectToggle = (subject) => {
    setSelectedSubjects((prev) => 
      prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    );
  };

  const handleClassToggle = (className) => {
    setSelectedClasses((prev) =>
      prev.includes(className) ? prev.filter((c) => c !== className) : [...prev, className]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      subjects: selectedSubjects,
      classes: selectedClasses,
      documents,
    });
  };

  const availableSubjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Hindi",
    "History",
    "Geography",
    "Economics",
    "Political Science",
    "Computer Science",
    "Physical Education",
    "Art",
    "Music",
  ];

  const availableClasses = ["Nursery", "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[80vh] overflow-y-auto p-4">
      {/* Personal Details */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">1. Personal Details</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name *</label>
              <input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                placeholder="Enter full name"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Date of Birth *</label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowDatePicker(!showDatePicker)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left flex items-center justify-between"
                >
                  <span>{formData.dateOfBirth ? formatDate(formData.dateOfBirth) : "Pick a date"}</span>
                  <FiCalendar className="h-4 w-4 text-gray-400" />
                </button>
                {showDatePicker && (
                  <div className="absolute z-10 mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-2">
                    <input
                      type="date"
                      value={formData.dateOfBirth ? formData.dateOfBirth.toISOString().split('T')[0] : ''}
                      onChange={(e) => handleInputChange("dateOfBirth", new Date(e.target.value))}
                      className="p-2 border rounded"
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        type="button"
                        onClick={() => setShowDatePicker(false)}
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                      >
                        OK
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Gender *</label>
              <select
                id="gender"
                value={formData.gender}
                onChange={(e) => handleInputChange("gender", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="nationality" className="block text-sm font-medium text-gray-700">Nationality</label>
              <input
                id="nationality"
                type="text"
                value={formData.nationality}
                onChange={(e) => handleInputChange("nationality", e.target.value)}
                placeholder="Enter nationality"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="aadhaarNumber" className="block text-sm font-medium text-gray-700">Aadhaar Number</label>
              <input
                id="aadhaarNumber"
                type="text"
                value={formData.aadhaarNumber}
                onChange={(e) => handleInputChange("aadhaarNumber", e.target.value)}
                placeholder="Enter Aadhaar number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="bloodGroup" className="block text-sm font-medium text-gray-700">Blood Group</label>
              <select
                id="bloodGroup"
                value={formData.bloodGroup}
                onChange={(e) => handleInputChange("bloodGroup", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select blood group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">2. Contact Information</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="permanentAddress" className="block text-sm font-medium text-gray-700">Permanent Address *</label>
            <textarea
              id="permanentAddress"
              value={formData.permanentAddress}
              onChange={(e) => handleInputChange("permanentAddress", e.target.value)}
              placeholder="Enter permanent address"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="currentAddress" className="block text-sm font-medium text-gray-700">Current Address</label>
            <textarea
              id="currentAddress"
              value={formData.currentAddress}
              onChange={(e) => handleInputChange("currentAddress", e.target.value)}
              placeholder="Enter current address (if different from permanent)"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number *</label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="Enter phone number"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email ID *</label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter email address"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="emergencyContact" className="block text-sm font-medium text-gray-700">Emergency Contact</label>
              <input
                id="emergencyContact"
                type="tel"
                value={formData.emergencyContact}
                onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
                placeholder="Enter emergency contact"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Professional Details */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">3. Professional Details</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="department" className="block text-sm font-medium text-gray-700">Department *</label>
              <select
                id="department"
                value={formData.department}
                onChange={(e) => handleInputChange("department", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select department</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="Social Studies">Social Studies</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Physical Education">Physical Education</option>
                <option value="Arts">Arts</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="designation" className="block text-sm font-medium text-gray-700">Designation</label>
              <select
                id="designation"
                value={formData.designation}
                onChange={(e) => handleInputChange("designation", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select designation</option>
                <option value="Teacher">Teacher</option>
                <option value="Senior Teacher">Senior Teacher</option>
                <option value="Head of Department">Head of Department</option>
                <option value="Vice Principal">Vice Principal</option>
                <option value="Principal">Principal</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="qualification" className="block text-sm font-medium text-gray-700">Highest Qualification *</label>
              <input
                id="qualification"
                type="text"
                value={formData.qualification}
                onChange={(e) => handleInputChange("qualification", e.target.value)}
                placeholder="e.g., M.A. in English"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="experience" className="block text-sm font-medium text-gray-700">Total Experience</label>
              <input
                id="experience"
                type="text"
                value={formData.experience}
                onChange={(e) => handleInputChange("experience", e.target.value)}
                placeholder="e.g., 5 years"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="specialization" className="block text-sm font-medium text-gray-700">Specialization</label>
              <input
                id="specialization"
                type="text"
                value={formData.specialization}
                onChange={(e) => handleInputChange("specialization", e.target.value)}
                placeholder="Enter area of specialization"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Date of Joining</label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowJoinDatePicker(!showJoinDatePicker)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left flex items-center justify-between"
                >
                  <span>{formData.joinDate ? formatDate(formData.joinDate) : "Pick a date"}</span>
                  <FiCalendar className="h-4 w-4 text-gray-400" />
                </button>
                {showJoinDatePicker && (
                  <div className="absolute z-10 mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-2">
                    <input
                      type="date"
                      value={formData.joinDate ? formData.joinDate.toISOString().split('T')[0] : ''}
                      onChange={(e) => handleInputChange("joinDate", new Date(e.target.value))}
                      className="p-2 border rounded"
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        type="button"
                        onClick={() => setShowJoinDatePicker(false)}
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                      >
                        OK
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Assignment */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">4. Academic Assignment</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Subjects to Teach</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-32 overflow-y-auto border rounded-lg p-3">
              {availableSubjects.map((subject) => (
                <label key={subject} className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedSubjects.includes(subject)}
                    onChange={() => handleSubjectToggle(subject)}
                    className="rounded"
                  />
                  <span>{subject}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Classes to Handle</label>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-2 border rounded-lg p-3">
              {availableClasses.map((className) => (
                <label key={className} className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedClasses.includes(className)}
                    onChange={() => handleClassToggle(className)}
                    className="rounded"
                  />
                  <span>Class {className}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">5. Additional Information</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="previousExperience" className="block text-sm font-medium text-gray-700">Previous Work Experience</label>
            <textarea
              id="previousExperience"
              value={formData.previousExperience}
              onChange={(e) => handleInputChange("previousExperience", e.target.value)}
              placeholder="Enter details of previous work experience"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="achievements" className="block text-sm font-medium text-gray-700">Achievements & Awards</label>
            <textarea
              id="achievements"
              value={formData.achievements}
              onChange={(e) => handleInputChange("achievements", e.target.value)}
              placeholder="Enter any achievements, awards, or recognitions"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="references" className="block text-sm font-medium text-gray-700">References</label>
            <textarea
              id="references"
              value={formData.references}
              onChange={(e) => handleInputChange("references", e.target.value)}
              placeholder="Enter reference contacts (Name, Position, Contact)"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Documents Section */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">6. Documents Required</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Resume/CV</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => e.target.files?.[0] && handleDocumentUpload("resume", e.target.files[0])}
                  className="hidden"
                  id="resume"
                />
                <label htmlFor="resume" className="cursor-pointer">
                  <FiUpload className="mx-auto h-8 w-8 text-gray-400" />
                  <p className="text-sm text-gray-600 mt-2">
                    {documents.resume ? documents.resume.name : "Click to upload resume"}
                  </p>
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Educational Certificates</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => e.target.files?.[0] && handleDocumentUpload("certificates", e.target.files[0])}
                  className="hidden"
                  id="certificates"
                />
                <label htmlFor="certificates" className="cursor-pointer">
                  <FiUpload className="mx-auto h-8 w-8 text-gray-400" />
                  <p className="text-sm text-gray-600 mt-2">
                    {documents.certificates ? documents.certificates.name : "Click to upload certificates"}
                  </p>
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Passport-sized Photograph</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={(e) => e.target.files?.[0] && handleDocumentUpload("photograph", e.target.files[0])}
                  className="hidden"
                  id="photograph"
                />
                <label htmlFor="photograph" className="cursor-pointer">
                  <FiUpload className="mx-auto h-8 w-8 text-gray-400" />
                  <p className="text-sm text-gray-600 mt-2">
                    {documents.photograph ? documents.photograph.name : "Click to upload photograph"}
                  </p>
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">ID Proof</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => e.target.files?.[0] && handleDocumentUpload("idProof", e.target.files[0])}
                  className="hidden"
                  id="id-proof"
                />
                <label htmlFor="id-proof" className="cursor-pointer">
                  <FiUpload className="mx-auto h-8 w-8 text-gray-400" />
                  <p className="text-sm text-gray-600 mt-2">
                    {documents.idProof ? documents.idProof.name : "Click to upload ID proof"}
                  </p>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-4 pt-6 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          {isEdit ? "Update Teacher" : "Add Teacher"}
        </button>
      </div>
    </form>
  );
};

export default AddTeacherForm;