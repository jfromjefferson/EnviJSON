import { useState } from "react";

interface JsonPreviewProps {
  data: object | null;
  label: string;
}

export default function JsonPreview({ data, label }: JsonPreviewProps) {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const json = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="json-preview">
      <div className="json-preview-header">
        <h6 className="mb-0">{label} JSON</h6>
        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={handleCopy}>
          {copied ? "Copiado!" : "Copiar"}
        </button>
      </div>
      <pre className="json-output">{json}</pre>
    </div>
  );
}
