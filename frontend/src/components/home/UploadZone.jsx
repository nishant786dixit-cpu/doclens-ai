import { useRef, useState } from "react";
import { uploadDocument } from "../../services/uploadService";

function UploadZone() {

    const [selectedFile, setSelectedFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [aiResponse, setAiResponse] = useState("");

    const fileInputRef = useRef(null);
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (!file) return;
        setSelectedFile(file);
        console.log(file);
    };

    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    const handleUpload = async () => {
      if (!selectedFile) {
        alert("Please select a document first.");
        return;
      }
      try {
        setIsUploading(true);

        const result = await uploadDocument(selectedFile);
        setAiResponse(result.aiResponse);

        console.log(result);

        setSuccessMessage("Document uploaded successfully!");
        setSelectedFile(null);
        fileInputRef.current.value = "";

        setTimeout(() => {
          setSuccessMessage("");
        }, 3000);
      } catch (error) {
        setSuccessMessage("");
        console.error(error);

        alert("Upload failed.");
      } finally {
        setIsUploading(false);
      }
    };

  return (
    <section className="px-6 -mt-10 relative z-10">
      <div className="max-w-3xl mx-auto">

        <div onClick={handleUploadClick} className="bg-white border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center shadow-lg hover:border-blue-500 transition-all duration-300 cursor-pointer">

          <div className="text-6xl">
            <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={handleFileChange}
            />
            📄
          </div>

          <h3 className="text-2xl font-semibold mt-6 text-slate-900">
            Drag & Drop your document
          </h3>

          <p className="text-slate-600 mt-3">
            or click anywhere to browse
          </p>

          <p className="text-sm text-slate-400 mt-6">
            Supports PDF, JPG and PNG
          </p>

          {selectedFile && (
            <div className="mt-4 text-center">
              <p className="text-sm text-slate-600">
                Selected File:
              </p>

              <p className="font-medium text-blue-600 break-all">
                {selectedFile.name}
              </p>
            </div>
          )}

          {successMessage && (
            <div className="mt-4 rounded-lg bg-green-100 border border-green-300 p-3">
              <p className="text-green-700 font-medium">
                ✅ {successMessage}
              </p>
            </div>
          )}

          <button
            onClick={(event) => {
              event.stopPropagation();
              handleUpload();
            }}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            {isUploading ? "Uploading..." : "Upload Document"}
          </button>

          {aiResponse && (
            <div className="mt-8 rounded-xl bg-slate-100 p-6 text-left">
              <h3 className="text-xl font-bold mb-3">
                🤖 AI Summary
              </h3>

              <p className="whitespace-pre-wrap text-slate-700">
                {aiResponse}
              </p>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}

export default UploadZone;