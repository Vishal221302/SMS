import { useState } from "react";
import { FiFileText, FiDownload, FiUpload, FiEye, FiCheckCircle, FiXCircle } from "react-icons/fi";

// Student documents interface
const documentTypes = [
  { key: "birthCertificate", label: "Birth Certificate", required: true },
  { key: "photographs", label: "Photographs", required: true },
  { key: "addressProof", label: "Address Proof", required: true },
  { key: "reportCard", label: "Previous Report Card", required: false },
  { key: "medicalRecords", label: "Medical Records", required: false },
  { key: "transferCertificate", label: "Transfer Certificate", required: false },
  { key: "characterCertificate", label: "Character Certificate", required: false },
  { key: "incomeCertificate", label: "Income Certificate", required: false },
];

const StudentDocuments = ({ student, onDocumentUpdate }) => {
  const [showDocumentsDialog, setShowDocumentsDialog] = useState(false);
  const [uploadingDoc, setUploadingDoc] = useState(null);

  const documents = student.documents || {};
  const uploadedCount = Object.values(documents).filter(Boolean).length;
  const requiredCount = documentTypes.filter((doc) => doc.required).length;
  const requiredUploaded = documentTypes.filter(
    (doc) => doc.required && documents[doc.key]
  ).length;

  const handleFileUpload = async (docType, file) => {
    setUploadingDoc(docType);

    // Simulate file upload
    setTimeout(() => {
      const updatedDocuments = {
        ...documents,
        [docType]: file.name,
      };

      if (onDocumentUpdate) {
        onDocumentUpdate(student.id, updatedDocuments);
      }

      setUploadingDoc(null);
    }, 1500);
  };

  const handleDownload = (fileName) => {
    // Simulate file download
    console.log(`Downloading: ${fileName}`);
    // In a real app, this would trigger the actual download
  };

  const getDocumentStatus = () => {
    if (requiredUploaded === requiredCount) {
      return { status: "complete", color: "bg-green-100 text-green-800", icon: FiCheckCircle };
    } else if (uploadedCount > 0) {
      return { status: "partial", color: "bg-yellow-100 text-yellow-800", icon: FiUpload };
    } else {
      return { status: "pending", color: "bg-red-100 text-red-800", icon: FiXCircle };
    }
  };

  const docStatus = getDocumentStatus();
  const StatusIcon = docStatus.icon;

  return (
    <>
      {/* Documents Button for Table */}
      <div className="flex items-center gap-2">
        <button 
          onClick={() => setShowDocumentsDialog(true)} 
          className="flex items-center px-3 py-1 border rounded-md text-sm"
        >
          <FiFileText className="h-3 w-3 mr-1" />
          {uploadedCount} docs
        </button>
        <span className={`px-2 py-1 rounded-md text-xs ${docStatus.color} flex items-center`}>
          <StatusIcon className="h-3 w-3 mr-1" />
          {docStatus.status}
        </span>
      </div>

      {/* Documents Dialog */}
      {showDocumentsDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-blue-600">
                Documents - {student.name} ({student.studentId})
              </h2>
            </div>

            <div className="space-y-6">
              {/* Document Status Summary */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="text-lg font-semibold mb-3">Document Status</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{uploadedCount}</div>
                    <div className="text-sm text-gray-600">Total Uploaded</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {requiredUploaded}/{requiredCount}
                    </div>
                    <div className="text-sm text-gray-600">Required Documents</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{documentTypes.length - uploadedCount}</div>
                    <div className="text-sm text-gray-600">Pending Upload</div>
                  </div>
                </div>
              </div>

              {/* Required Documents */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="text-lg font-semibold text-red-600 mb-3">Required Documents</h3>
                <div className="grid grid-cols-1 gap-4">
                  {documentTypes
                    .filter((doc) => doc.required)
                    .map((docType) => {
                      const fileName = documents[docType.key];
                      const isUploading = uploadingDoc === docType.key;

                      return (
                        <div
                          key={docType.key}
                          className="flex items-center justify-between p-4 border rounded-lg bg-red-50"
                        >
                          <div className="flex items-center gap-3">
                            <FiFileText className="h-5 w-5 text-red-600" />
                            <div>
                              <p className="font-medium">{docType.label}</p>
                              <p className="text-sm text-gray-600">{fileName ? fileName : "Not uploaded"}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {fileName ? (
                              <>
                                <span className="px-2 py-1 rounded-md bg-green-100 text-green-800 text-xs flex items-center">
                                  <FiCheckCircle className="h-3 w-3 mr-1" />
                                  Uploaded
                                </span>
                                <button 
                                  onClick={() => handleDownload(fileName)}
                                  className="flex items-center px-3 py-1 border rounded-md text-sm"
                                >
                                  <FiEye className="h-4 w-4 mr-2" />
                                  View
                                </button>
                                <button 
                                  onClick={() => handleDownload(fileName)}
                                  className="flex items-center px-3 py-1 border rounded-md text-sm"
                                >
                                  <FiDownload className="h-4 w-4 mr-2" />
                                  Download
                                </button>
                              </>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span className="px-2 py-1 rounded-md bg-red-100 text-red-800 text-xs flex items-center">
                                  <FiXCircle className="h-3 w-3 mr-1" />
                                  Required
                                </span>
                                <label className="cursor-pointer">
                                  <input
                                    type="file"
                                    className="hidden"
                                    accept=".pdf,.jpg,.jpeg,.png"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      if (file) handleFileUpload(docType.key, file);
                                    }}
                                    disabled={isUploading}
                                  />
                                  <button 
                                    className="flex items-center px-3 py-1 border rounded-md text-sm"
                                    disabled={isUploading}
                                  >
                                    <FiUpload className="h-4 w-4 mr-2" />
                                    {isUploading ? "Uploading..." : "Upload"}
                                  </button>
                                </label>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Optional Documents */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="text-lg font-semibold text-blue-600 mb-3">Optional Documents</h3>
                <div className="grid grid-cols-1 gap-4">
                  {documentTypes
                    .filter((doc) => !doc.required)
                    .map((docType) => {
                      const fileName = documents[docType.key];
                      const isUploading = uploadingDoc === docType.key;

                      return (
                        <div key={docType.key} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <FiFileText className="h-5 w-5 text-blue-600" />
                            <div>
                              <p className="font-medium">{docType.label}</p>
                              <p className="text-sm text-gray-600">{fileName ? fileName : "Not uploaded"}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {fileName ? (
                              <>
                                <span className="px-2 py-1 rounded-md bg-green-100 text-green-800 text-xs flex items-center">
                                  <FiCheckCircle className="h-3 w-3 mr-1" />
                                  Uploaded
                                </span>
                                <button 
                                  onClick={() => handleDownload(fileName)}
                                  className="flex items-center px-3 py-1 border rounded-md text-sm"
                                >
                                  <FiEye className="h-4 w-4 mr-2" />
                                  View
                                </button>
                                <button 
                                  onClick={() => handleDownload(fileName)}
                                  className="flex items-center px-3 py-1 border rounded-md text-sm"
                                >
                                  <FiDownload className="h-4 w-4 mr-2" />
                                  Download
                                </button>
                              </>
                            ) : (
                              <label className="cursor-pointer">
                                <input
                                  type="file"
                                  className="hidden"
                                  accept=".pdf,.jpg,.jpeg,.png"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) handleFileUpload(docType.key, file);
                                  }}
                                  disabled={isUploading}
                                />
                                <button 
                                  className="flex items-center px-3 py-1 border rounded-md text-sm"
                                  disabled={isUploading}
                                >
                                  <FiUpload className="h-4 w-4 mr-2" />
                                  {isUploading ? "Uploading..." : "Upload"}
                                </button>
                              </label>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setShowDocumentsDialog(false)}
                className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentDocuments;