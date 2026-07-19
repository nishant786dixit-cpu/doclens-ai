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

      if (file.type !== "application/pdf") {
        alert("Currently, DocLens AI supports PDF documents only.");
        fileInputRef.current.value = "";
        return;
      }

      setSuccessMessage("");
      setAiResponse("");
      setSelectedFile(file);

      console.log(file);
    };

    const handleUploadClick = () => {
      if (aiResponse) {
        setAiResponse("");
        setSuccessMessage("");
        setSelectedFile(null);
      }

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
        setSuccessMessage("Document analyzed successfully!");
        // setSelectedFile(null);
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

    const formatFileSize = (bytes) => {
      if (bytes < 1024) return `${bytes} Bytes`;
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

  return (
    <section className="px-6 -mt-10 relative z-10">
      <div className="max-w-3xl mx-auto">

        <div onClick={handleUploadClick} className="bg-white border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center shadow-lg hover:border-blue-500 transition-all duration-300 cursor-pointer">

          <div className="text-6xl">
            <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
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
            Supports PDF documents (Max 10 MB)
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

              if (aiResponse) {
                handleUploadClick();
              } else {
                handleUpload();
              }
            }}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            {isUploading
              ? "🤖 Analyzing..."
              : aiResponse
              ? "📄 Analyze Another Document"
              : "📤 Upload Document"}
          </button>

          {successMessage && selectedFile && (
            <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-6">

              <h3 className="text-xl font-bold text-slate-900">
                📄 Document Information
              </h3>

              <div className="mt-4 space-y-2 text-slate-700">

                <p>
                  <strong>File:</strong> {selectedFile.name}
                </p>

                <p>
                  <strong>Size:</strong> {formatFileSize(selectedFile.size)}
                </p>

                <p className="text-green-600 font-medium">
                  ✅ Uploaded Successfully
                </p>

              </div>

            </div>
          )}

          {isUploading && (
            <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-6 text-center animate-pulse">

              <h3 className="text-2xl font-bold text-blue-700">
                🤖 DocLens AI is analyzing your document...
              </h3>

              <p className="mt-4 text-slate-700">
                📄 Reading your PDF...
              </p>

              <p className="mt-2 text-slate-700">
                🧠 Understanding the content...
              </p>

              <p className="mt-2 text-slate-700">
                ⚠️ Identifying important points...
              </p>

            </div>
          )}

          {aiResponse && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-lg p-6 text-left">

              <div className="flex items-center gap-3 mb-5 border-b pb-4">
                <div className="text-3xl">🤖</div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    AI Analysis
                  </h3>

                  <p className="text-sm text-slate-500">
                    Generated by DocLens AI
                  </p>
                </div>
              </div>

              <div className="whitespace-pre-wrap leading-8 text-slate-700">
                {aiResponse}
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}

export default UploadZone;