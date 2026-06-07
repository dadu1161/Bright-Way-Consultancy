import { useState, useRef } from "react";
import { DocumentArrowUpIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

export default function DragDropFile({ label, name, accept, file, onChange, required }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = (files) => {
    const f = files?.[0];
    if (!f) return;
    onChange({ target: { name, files: [f] } });
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-[#2C3F63] mb-1.5">
        {label}{required ? " *" : ""}
      </label>
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed cursor-pointer transition-all ${
          dragOver
            ? "border-[#F48E20] bg-orange-50"
            : file
              ? "border-green-200 bg-green-50/50"
              : "border-gray-200 hover:border-[#F48E20] hover:bg-orange-50/30"
        }`}
      >
        {file ? (
          <>
            <CheckCircleIcon className="w-8 h-8 text-green-500" />
            <p className="text-sm font-semibold text-[#2C3F63] text-center truncate max-w-full px-2">{file.name}</p>
            <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(0)} KB · Click or drop to replace</p>
          </>
        ) : (
          <>
            <DocumentArrowUpIcon className="w-8 h-8 text-[#F48E20]" />
            <p className="text-sm font-medium text-[#2C3F63]">Drag & drop or click to upload</p>
            <p className="text-xs text-gray-400">PDF, JPG, PNG up to 10MB</p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          name={name}
          accept={accept}
          className="hidden"
          onChange={onChange}
        />
      </div>
    </div>
  );
}
