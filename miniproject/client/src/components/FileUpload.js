import { useState } from "react";
import axios from "axios";
import "./FileUpload.css";

const FileUpload = ({ contract, account, provider }) => {
  const [file,      setFile]      = useState(null);
  const [fileName,  setFileName]  = useState("");
  const [uploading, setUploading] = useState(false);
  const [dragging,  setDragging]  = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { alert("Please select a file first."); return; }
    if (!contract) { alert("Smart contract not connected. Check MetaMask."); return; }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("file", file);

      const resFile = await axios({
        method: "post",
        url: "https://api.pinata.cloud/pinning/pinFileToIPFS",
        data: formData,
        headers: {
          pinata_api_key: `b0d91acd46fc2d8725cb`,
          pinata_secret_api_key: `a9afa8a8bc7db53939c629aab7f74db679f7406dabda821513670c78c43c11c9`,
          "Content-Type": "multipart/form-data",
        },
      });

      const ImgHash = `https://gateway.pinata.cloud/ipfs/${resFile.data.IpfsHash}`;
      const tx = await contract.add(account, ImgHash);
      await tx.wait();
      alert("✅ File uploaded and stored on-chain!");
    } catch (err) {
      console.error(err);
      alert("Upload failed: " + (err?.response?.data?.error?.details || err.message));
    } finally {
      setUploading(false);
      setFileName("");
      setFile(null);
    }
  };

  const pickFile = (f) => {
    if (!f) return;
    const reader = new window.FileReader();
    reader.readAsArrayBuffer(f);
    reader.onloadend = () => setFile(f);
    setFileName(f.name);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="upload-card">
      <div className="card-label">
        <span className="card-label-dot" />
        Upload File
      </div>

      <form onSubmit={handleSubmit}>
        <label
          htmlFor="file-upload"
          className={`drop-zone${fileName ? " has-file" : ""}${dragging ? " dragging" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
        >
          <span className="drop-icon">{fileName ? "📄" : "☁️"}</span>
          <p className="drop-title">
            {fileName ? "File selected" : "Drop your file here"}
          </p>
          <p className="drop-sub">
            {fileName ? "" : "or click to browse"}
          </p>
          {fileName && (
            <span className="file-name-badge">📎 {fileName}</span>
          )}
        </label>
        <input
          disabled={!account}
          type="file"
          id="file-upload"
          name="data"
          onChange={(e) => { pickFile(e.target.files[0]); e.preventDefault(); }}
        />

        <button
          type="submit"
          className={`btn-upload${uploading ? " uploading" : ""}`}
          disabled={!file || uploading}
        >
          {uploading ? (
            <><span className="upload-spinner" />Uploading to IPFS…</>
          ) : (
            "Upload File →"
          )}
        </button>
      </form>
    </div>
  );
};

export default FileUpload;
