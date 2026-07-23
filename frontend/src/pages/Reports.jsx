import { useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  BrainCircuit,
  CheckCircle2,
  FileText,
  UploadCloud,
  X,
} from "lucide-react";

function Reports() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysisReady, setAnalysisReady] = useState(false);

  const fileSize = useMemo(() => {
    if (!selectedFile) {
      return "";
    }

    return `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB`;
  }, [selectedFile]);

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setSelectedFile(file);
    setAnalysisReady(false);
  }

  function handleAnalyze() {
    if (!selectedFile) {
      return;
    }

    setAnalysisReady(true);
  }

  function clearFile() {
    setSelectedFile(null);
    setAnalysisReady(false);
  }

  return (
    <section className="min-h-screen bg-[#f7fbff] pt-32">
      <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            <FileText size={17} />
            Medical Report Upload
          </div>

          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Upload reports for AI-ready medical analysis.
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            This module prepares your project for OCR-based report reading,
            document storage, and AI health insight generation.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <label
              htmlFor="report-upload"
              className="flex min-h-[340px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-8 text-center transition hover:border-blue-400 hover:bg-blue-50"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-700/20">
                <UploadCloud size={32} />
              </div>

              <h2 className="mt-6 text-2xl font-black text-slate-950">
                Drop your medical report here
              </h2>

              <p className="mt-3 max-w-md leading-7 text-slate-500">
                Upload PDF, PNG, JPG, or JPEG reports. Future backend support
                can extract text using OCR and generate medical insights.
              </p>

              <span className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-black text-blue-700 shadow-sm">
                Browse File
              </span>

              <input
                id="report-upload"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {selectedFile && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                      <FileText size={24} />
                    </div>

                    <div>
                      <h3 className="break-all text-lg font-black text-slate-950">
                        {selectedFile.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-500">
                        {selectedFile.type || "Unknown type"} • {fileSize}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={clearFile}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm transition hover:text-red-600"
                  >
                    <X size={20} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-700 px-6 py-4 font-black text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800"
                >
                  <BrainCircuit size={20} />
                  Analyze Report
                </button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl shadow-blue-900/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-blue-200">
                    OCR + AI Pipeline
                  </p>
                  <h2 className="mt-1 text-2xl font-black">
                    Report intelligence
                  </h2>
                </div>

                <div className="rounded-xl bg-blue-600 p-3">
                  <Activity size={28} />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  "Upload medical reports",
                  "Extract text using OCR",
                  "Identify medical values",
                  "Generate AI health insights",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-slate-100"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-xs">
                      {index + 1}
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {analysisReady ? (
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-center gap-3 text-emerald-700">
                  <CheckCircle2 size={24} />
                  <h2 className="text-xl font-black">Demo analysis ready</h2>
                </div>

                <p className="mt-4 leading-7 text-slate-700">
                  File uploaded successfully. This project module is ready to be
                  connected with a FastAPI OCR endpoint using Tesseract,
                  EasyOCR, or a document AI service.
                </p>

                <div className="mt-5 rounded-2xl bg-white p-5">
                  <p className="text-sm font-black text-slate-500">
                    Suggested backend endpoint
                  </p>
                  <code className="mt-2 block rounded-lg bg-slate-950 px-4 py-3 text-sm text-blue-100">
                    POST /api/reports/upload
                  </code>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6">
                <div className="flex items-center gap-3 text-amber-700">
                  <AlertCircle size={24} />
                  <h2 className="text-xl font-black">Module status</h2>
                </div>

                <p className="mt-4 leading-7 text-slate-700">
                  Frontend upload is ready. Backend OCR can be added next if you
                  want real report text extraction.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Reports;