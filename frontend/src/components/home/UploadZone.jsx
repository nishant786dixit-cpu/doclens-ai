function UploadZone() {
  return (
    <section className="px-6 -mt-10 relative z-10">
      <div className="max-w-3xl mx-auto">

        <div className="bg-white border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center shadow-lg hover:border-blue-500 transition-all duration-300 cursor-pointer">

          <div className="text-6xl">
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

        </div>

      </div>
    </section>
  );
}

export default UploadZone;