import React, { useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";

type Status = "Draft" | "In Review" | "Signed";

const DocumentChamber: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [fileURL, setFileURL] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("Draft");

  const [signature, setSignature] = useState<string | null>(null);
  const sigPadRef = useRef<SignatureCanvas>(null);

  // Upload file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setFileURL(URL.createObjectURL(selected));
      setStatus("In Review");
    }
  };

  // Remove file
  const removeFile = () => {
    setFile(null);
    setFileURL(null);
    setSignature(null);
    setStatus("Draft");
  };

  // Save signature
  const saveSignature = () => {
    if (sigPadRef.current && !sigPadRef.current.isEmpty()) {
      const sign = sigPadRef.current.toDataURL();
      setSignature(sign);
      setStatus("Signed");
    } else {
      alert("Please add signature first");
    }
  };

  // Clear signature pad
  const clearSignature = () => {
    sigPadRef.current?.clear();
  };

  // Remove saved signature
  const removeSignature = () => {
    setSignature(null);
    setStatus("In Review");
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow space-y-6">

      <h2 className="text-xl font-semibold">📄 Document Chamber</h2>

      {/* Upload */}
      <div>
        <input type="file" onChange={handleFileUpload} />
      </div>

      {/* Status */}
      <div>
        <span className="font-medium">Status: </span>
        <span className={`px-2 py-1 rounded text-white ${
          status === "Draft"
            ? "bg-gray-500"
            : status === "In Review"
            ? "bg-yellow-500"
            : "bg-green-600"
        }`}>
          {status}
        </span>
      </div>

      {/* File Preview */}
      {fileURL && (
        <div className="border p-3 rounded">
          <p className="mb-2 font-medium">{file?.name}</p>

          {/* PDF Preview */}
          {file?.type === "application/pdf" ? (
            <iframe
              src={fileURL}
              className="w-full h-64 border"
              title="PDF Preview"
            />
          ) : (
            <p>Preview not supported for this file</p>
          )}

          <button
            onClick={removeFile}
            className="mt-2 text-red-600 text-sm"
          >
            Remove File
          </button>
        </div>
      )}

      {/* Signature Pad */}
{file && (
  <div className="border rounded-lg p-4 space-y-3 bg-gray-50">
    
    <p className="text-sm font-medium text-gray-700">
      Add Signature
    </p>

    {/* Small Signature Box */}
    <SignatureCanvas
      ref={sigPadRef}
      canvasProps={{
        className: "border rounded-md w-full h-24 bg-white"
      }}
    />

    {/* Buttons in ONE LINE */}
    <div className="flex justify-end gap-2">
      <button
        onClick={clearSignature}
        className="text-sm px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
      >
        Clear
      </button>

      <button
        onClick={saveSignature}
        className="text-sm px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"
      >
        Save
      </button>
    </div>

  </div>
)}

      {/* Show Saved Signature */}
      {signature && (
        <div className="border p-3 rounded">
          <p className="font-medium mb-2">Saved Signature:</p>

          <img src={signature} alt="Signature" className="h-20 border" />

          <button
            onClick={removeSignature}
            className="text-red-600 text-sm mt-2"
          >
            Remove Signature
          </button>
        </div>
      )}
    </div>
  );
};

export default DocumentChamber;