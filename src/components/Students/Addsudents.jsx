import React, { useState } from 'react';
import { 
  FiCalendar,
  FiUpload,
  FiChevronDown,
   FiFile, FiTrash2
} from 'react-icons/fi';

import { format } from 'date-fns';

export function AddStudentForm({ onSubmit, onCancel }) {
  const [documents, setDocuments] = useState({
  birthCertificate: null,
  photographs: null,
  addressProof: null,
  schoolDocuments: null
});

const handleFileUpload = (event, documentType) => {
  const file = event.target.files[0];
  if (file) {
    setDocuments(prev => ({
      ...prev,
      [documentType]: file
    }));
  }
};

const removeDocument = (documentType) => {
  setDocuments(prev => ({
    ...prev,
    [documentType]: null
  }));
};
  const [formData, setFormData] = useState({
    // Personal Details
    fullName: "",
    dateOfBirth: undefined,
    gender: "",
    nationality: "",
    religion: "",
    aadhaarNumber: "",
    bloodGroup: "",
    birthplace: "",

    // Contact Information
    permanentAddress: "",
    currentAddress: "",
    parentPhone: "",
    email: "",

    // Academic Details
    lastSchool: "",
    admissionClass: "",
    tcDetails: "",
    previousMarks: "",

    // Parent/Guardian Information
    fatherName: "",
    fatherOccupation: "",
    fatherContact: "",
    motherName: "",
    motherOccupation: "",
    motherContact: "",
    guardianName: "",
    guardianContact: "",

    // Additional Information
    medicalHistory: "",
    extracurricular: "",
    siblingDetails: "",
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGenderDropdown, setShowGenderDropdown] = useState(false);
  const [showBloodGroupDropdown, setShowBloodGroupDropdown] = useState(false);
  const [showClassDropdown, setShowClassDropdown] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[80vh] overflow-y-auto p-4">
      {/* Personal Details */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">1. Student's Personal Details</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                Full Name *
              </label>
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
              <label className="block text-sm font-medium text-gray-700">
                Date of Birth *
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowDatePicker(!showDatePicker)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left flex items-center justify-between bg-white"
                >
                  <div className="flex items-center">
                    <FiCalendar className="mr-2 h-4 w-4 text-gray-400" />
                    {formData.dateOfBirth ? format(formData.dateOfBirth, "PPP") : "Pick a date"}
                  </div>
                  <FiChevronDown className="h-4 w-4 text-gray-400" />
                </button>
                {showDatePicker && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg p-2">
                    <input
                      type="date"
                      value={formData.dateOfBirth ? format(formData.dateOfBirth, "yyyy-MM-dd") : ""}
                      onChange={(e) => {
                        handleInputChange("dateOfBirth", new Date(e.target.value));
                        setShowDatePicker(false);
                      }}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                Gender *
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowGenderDropdown(!showGenderDropdown)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left flex items-center justify-between bg-white"
                >
                  {formData.gender || "Select gender"}
                  <FiChevronDown className="h-4 w-4 text-gray-400" />
                </button>
                {showGenderDropdown && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg">
                    <button
                      type="button"
                      onClick={() => {
                        handleInputChange("gender", "male");
                        setShowGenderDropdown(false);
                      }}
                      className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                    >
                      Male
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleInputChange("gender", "female");
                        setShowGenderDropdown(false);
                      }}
                      className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                    >
                      Female
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleInputChange("gender", "other");
                        setShowGenderDropdown(false);
                      }}
                      className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                    >
                      Other
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="nationality" className="block text-sm font-medium text-gray-700">
                Nationality
              </label>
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
              <label htmlFor="religion" className="block text-sm font-medium text-gray-700">
                Religion/Caste
              </label>
              <input
                id="religion"
                type="text"
                value={formData.religion}
                onChange={(e) => handleInputChange("religion", e.target.value)}
                placeholder="Enter religion/caste"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="aadhaarNumber" className="block text-sm font-medium text-gray-700">
                Aadhaar Number
              </label>
              <input
                id="aadhaarNumber"
                type="text"
                value={formData.aadhaarNumber}
                onChange={(e) => handleInputChange("aadhaarNumber", e.target.value)}
                placeholder="Enter Aadhaar number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="bloodGroup" className="block text-sm font-medium text-gray-700">
                Blood Group
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowBloodGroupDropdown(!showBloodGroupDropdown)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left flex items-center justify-between bg-white"
                >
                  {formData.bloodGroup || "Select blood group"}
                  <FiChevronDown className="h-4 w-4 text-gray-400" />
                </button>
                {showBloodGroupDropdown && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg">
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
                      <button
                        key={group}
                        type="button"
                        onClick={() => {
                          handleInputChange("bloodGroup", group);
                          setShowBloodGroupDropdown(false);
                        }}
                        className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                      >
                        {group}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="birthplace" className="block text-sm font-medium text-gray-700">
                Birthplace
              </label>
              <input
                id="birthplace"
                type="text"
                value={formData.birthplace}
                onChange={(e) => handleInputChange("birthplace", e.target.value)}
                placeholder="Enter birthplace"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">2. Contact Information</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="permanentAddress" className="block text-sm font-medium text-gray-700">
              Permanent Address *
            </label>
            <textarea
              id="permanentAddress"
              value={formData.permanentAddress}
              onChange={(e) => handleInputChange("permanentAddress", e.target.value)}
              placeholder="Enter permanent address"
              required
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="currentAddress" className="block text-sm font-medium text-gray-700">
              Current Address
            </label>
            <textarea
              id="currentAddress"
              value={formData.currentAddress}
              onChange={(e) => handleInputChange("currentAddress", e.target.value)}
              placeholder="Enter current address (if different from permanent)"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="parentPhone" className="block text-sm font-medium text-gray-700">
                Parent/Guardian Phone *
              </label>
              <input
                id="parentPhone"
                type="tel"
                value={formData.parentPhone}
                onChange={(e) => handleInputChange("parentPhone", e.target.value)}
                placeholder="Enter phone number"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email ID
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter email address"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Academic Details */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">3. Academic Details</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="lastSchool" className="block text-sm font-medium text-gray-700">
                Last Attended School
              </label>
              <input
                id="lastSchool"
                type="text"
                value={formData.lastSchool}
                onChange={(e) => handleInputChange("lastSchool", e.target.value)}
                placeholder="Enter previous school name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="admissionClass" className="block text-sm font-medium text-gray-700">
                Class Seeking Admission To *
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowClassDropdown(!showClassDropdown)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left flex items-center justify-between bg-white"
                >
                  {formData.admissionClass || "Select class"}
                  <FiChevronDown className="h-4 w-4 text-gray-400" />
                </button>
                {showClassDropdown && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {["nursery", "lkg", "ukg", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => {
                          handleInputChange("admissionClass", cls);
                          setShowClassDropdown(false);
                        }}
                        className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                      >
                        {cls === "nursery" ? "Nursery" : 
                         cls === "lkg" ? "LKG" : 
                         cls === "ukg" ? "UKG" : 
                         `Class ${cls}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="tcDetails" className="block text-sm font-medium text-gray-700">
                Transfer Certificate Details
              </label>
              <input
                id="tcDetails"
                type="text"
                value={formData.tcDetails}
                onChange={(e) => handleInputChange("tcDetails", e.target.value)}
                placeholder="Enter TC number/details"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="previousMarks" className="block text-sm font-medium text-gray-700">
                Previous Class Marks/Grades
              </label>
              <input
                id="previousMarks"
                type="text"
                value={formData.previousMarks}
                onChange={(e) => handleInputChange("previousMarks", e.target.value)}
                placeholder="Enter marks or grades"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Parent/Guardian Information */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">4. Parent/Guardian Information</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="fatherName" className="block text-sm font-medium text-gray-700">
                Father's Name *
              </label>
              <input
                id="fatherName"
                type="text"
                value={formData.fatherName}
                onChange={(e) => handleInputChange("fatherName", e.target.value)}
                placeholder="Enter father's name"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="fatherOccupation" className="block text-sm font-medium text-gray-700">
                Father's Occupation
              </label>
              <input
                id="fatherOccupation"
                type="text"
                value={formData.fatherOccupation}
                onChange={(e) => handleInputChange("fatherOccupation", e.target.value)}
                placeholder="Enter occupation"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="fatherContact" className="block text-sm font-medium text-gray-700">
                Father's Contact
              </label>
              <input
                id="fatherContact"
                type="tel"
                value={formData.fatherContact}
                onChange={(e) => handleInputChange("fatherContact", e.target.value)}
                placeholder="Enter contact number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label htmlFor="motherName" className="block text-sm font-medium text-gray-700">
                Mother's Name *
              </label>
              <input
                id="motherName"
                type="text"
                value={formData.motherName}
                onChange={(e) => handleInputChange("motherName", e.target.value)}
                placeholder="Enter mother's name"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="motherOccupation" className="block text-sm font-medium text-gray-700">
                Mother's Occupation
              </label>
              <input
                id="motherOccupation"
                type="text"
                value={formData.motherOccupation}
                onChange={(e) => handleInputChange("motherOccupation", e.target.value)}
                placeholder="Enter occupation"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="motherContact" className="block text-sm font-medium text-gray-700">
                Mother's Contact
              </label>
              <input
                id="motherContact"
                type="tel"
                value={formData.motherContact}
                onChange={(e) => handleInputChange("motherContact", e.target.value)}
                placeholder="Enter contact number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="guardianName" className="block text-sm font-medium text-gray-700">
                Guardian's Name (if applicable)
              </label>
              <input
                id="guardianName"
                type="text"
                value={formData.guardianName}
                onChange={(e) => handleInputChange("guardianName", e.target.value)}
                placeholder="Enter guardian's name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="guardianContact" className="block text-sm font-medium text-gray-700">
                Guardian's Contact
              </label>
              <input
                id="guardianContact"
                type="tel"
                value={formData.guardianContact}
                onChange={(e) => handleInputChange("guardianContact", e.target.value)}
                placeholder="Enter guardian's contact"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-blue-600 mb-4">5. Additional Information</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="medicalHistory" className="block text-sm font-medium text-gray-700">
              Medical History (Allergies/Disabilities)
            </label>
            <textarea
              id="medicalHistory"
              value={formData.medicalHistory}
              onChange={(e) => handleInputChange("medicalHistory", e.target.value)}
              placeholder="Enter any medical conditions, allergies, or disabilities"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="extracurricular" className="block text-sm font-medium text-gray-700">
              Extra-Curricular Interests
            </label>
            <textarea
              id="extracurricular"
              value={formData.extracurricular}
              onChange={(e) => handleInputChange("extracurricular", e.target.value)}
              placeholder="Enter interests in sports, arts, music, etc."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="siblingDetails" className="block text-sm font-medium text-gray-700">
              Sibling Details (if studying in same school)
            </label>
            <textarea
              id="siblingDetails"
              value={formData.siblingDetails}
              onChange={(e) => handleInputChange("siblingDetails", e.target.value)}
              placeholder="Enter sibling names, classes, and student IDs"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Documents Section */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
  <h2 className="text-lg font-semibold text-blue-600 mb-4">6. Documents Required</h2>
  <div className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Birth Certificate */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Birth Certificate
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center relative">
          <input 
            type="file" 
            id="birth-certificate" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileUpload(e, 'birthCertificate')}
          />
          {!documents.birthCertificate ? (
            <>
              <FiUpload className="mx-auto h-8 w-8 text-gray-400" />
              <p className="text-sm text-gray-600 mt-2">Click to upload or drag and drop</p>
            </>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <FiFile className="h-6 w-6 text-green-500" />
              <span className="text-sm font-medium text-gray-700 truncate">
                {documents.birthCertificate.name}
              </span>
              <button 
                onClick={() => removeDocument('birthCertificate')}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Passport-sized Photographs */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Passport-sized Photographs
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center relative">
          <input 
            type="file" 
            id="photographs" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".jpg,.jpeg,.png"
            onChange={(e) => handleFileUpload(e, 'photographs')}
          />
          {!documents.photographs ? (
            <>
              <FiUpload className="mx-auto h-8 w-8 text-gray-400" />
              <p className="text-sm text-gray-600 mt-2">Click to upload or drag and drop</p>
            </>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <FiFile className="h-6 w-6 text-green-500" />
              <span className="text-sm font-medium text-gray-700 truncate">
                {documents.photographs.name}
              </span>
              <button 
                onClick={() => removeDocument('photographs')}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Address Proof */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Address Proof
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center relative">
          <input 
            type="file" 
            id="address-proof" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileUpload(e, 'addressProof')}
          />
          {!documents.addressProof ? (
            <>
              <FiUpload className="mx-auto h-8 w-8 text-gray-400" />
              <p className="text-sm text-gray-600 mt-2">Click to upload or drag and drop</p>
            </>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <FiFile className="h-6 w-6 text-green-500" />
              <span className="text-sm font-medium text-gray-700 truncate">
                {documents.addressProof.name}
              </span>
              <button 
                onClick={() => removeDocument('addressProof')}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Previous School Report Card & TC */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Previous School Report Card & TC
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center relative">
          <input 
            type="file" 
            id="school-documents" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileUpload(e, 'schoolDocuments')}
          />
          {!documents.schoolDocuments ? (
            <>
              <FiUpload className="mx-auto h-8 w-8 text-gray-400" />
              <p className="text-sm text-gray-600 mt-2">Click to upload or drag and drop</p>
            </>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <FiFile className="h-6 w-6 text-green-500" />
              <span className="text-sm font-medium text-gray-700 truncate">
                {documents.schoolDocuments.name}
              </span>
              <button 
                onClick={() => removeDocument('schoolDocuments')}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            </div>
          )}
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
          className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Add Student
        </button>
      </div>
    </form>
  );
}

// import React from "react";

// export function AddStudentForm() {
//   return (
//     <form className="grid gap-4 py-4">
//       {/* First Name */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="firstName" className="text-right text-sm font-medium leading-none">
//           First Name
//         </label>
//         <input
//           id="firstName"
//           type="text"
//           placeholder="John"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Last Name */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="lastName" className="text-right text-sm font-medium leading-none">
//           Last Name
//         </label>
//         <input
//           id="lastName"
//           type="text"
//           placeholder="Doe"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Class */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="class" className="text-right text-sm font-medium leading-none">
//           Class
//         </label>
//         <input
//           id="class"
//           type="text"
//           placeholder="Grade 10"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Section */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="section" className="text-right text-sm font-medium leading-none">
//           Section
//         </label>
//         <input
//           id="section"
//           type="text"
//           placeholder="A"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Subject */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="subject" className="text-right text-sm font-medium leading-none">
//           Subject
//         </label>
//         <input
//           id="subject"
//           type="text"
//           placeholder="Mathematics"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Mother's Name */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="motherName" className="text-right text-sm font-medium leading-none">
//           Mother's Name
//         </label>
//         <input
//           id="motherName"
//           type="text"
//           placeholder="Jane Doe"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Father's Name */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="fatherName" className="text-right text-sm font-medium leading-none">
//           Father's Name
//         </label>
//         <input
//           id="fatherName"
//           type="text"
//           placeholder="Richard Doe"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Address */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="address" className="text-right text-sm font-medium leading-none">
//           Address (Vill/City)
//         </label>
//         <textarea
//           id="address"
//           placeholder="123 Main St, Anytown"
//           className="col-span-3 min-h-[60px] rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Post */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="post" className="text-right text-sm font-medium leading-none">
//           Post
//         </label>
//         <input
//           id="post"
//           type="text"
//           placeholder="12345"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Zip Code */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="zip" className="text-right text-sm font-medium leading-none">
//           Zip Code
//         </label>
//         <input
//           id="zip"
//           type="text"
//           placeholder="90210"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* State */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="state" className="text-right text-sm font-medium leading-none">
//           State
//         </label>
//         <input
//           id="state"
//           type="text"
//           placeholder="California"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Country */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="country" className="text-right text-sm font-medium leading-none">
//           Country
//         </label>
//         <input
//           id="country"
//           type="text"
//           placeholder="USA"
//           className="col-span-3 h-9 rounded-md border border-gray-300 px-3 py-1 text-sm shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//         />
//       </div>

//       {/* Photo Upload */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="photo" className="text-right text-sm font-medium leading-none">
//           Photo
//         </label>
//         <input
//           id="photo"
//           type="file"
//           className="col-span-3 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
//         />
//       </div>

//       {/* Signature Upload */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="signature" className="text-right text-sm font-medium leading-none">
//           Signature
//         </label>
//         <input
//           id="signature"
//           type="file"
//           className="col-span-3 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
//         />
//       </div>

//       {/* Aadhar Card Upload */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="aadharCard" className="text-right text-sm font-medium leading-none">
//           Aadhar Card
//         </label>
//         <input
//           id="aadharCard"
//           type="file"
//           className="col-span-3 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
//         />
//       </div>

//       {/* Other Documents Upload */}
//       <div className="grid grid-cols-4 items-center gap-4">
//         <label htmlFor="otherDocuments" className="text-right text-sm font-medium leading-none">
//           Other Documents
//         </label>
//         <input
//           id="otherDocuments"
//           type="file"
//           multiple
//           className="col-span-3 block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
//         />
//       </div>

//       {/* Submit Button */}
//       <div className="flex justify-end">
//         <button
//           type="submit"
//           className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//         >
//           Add Student
//         </button>
//       </div>
//     </form>
//   );
// }