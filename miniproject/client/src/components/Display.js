import { useState } from "react";
import "./Display.css";

const Display = ({ contract, account }) => {
  const [data, setData] = useState([]);

  const getdata = async () => {
    if (!contract) { alert("Contract not connected."); return; }

    let dataArray;
    const otherAddress = document.querySelector(".addr-input").value.trim();

    try {
      dataArray = otherAddress
        ? await contract.display(otherAddress)
        : await contract.display(account);
    } catch {
      alert("Access denied or no files found.");
      return;
    }

    if (!dataArray || dataArray.length === 0) {
      alert("No files found for this address.");
      setData([]);
      return;
    }

    setData(dataArray);
  };

  return (
    <div className="display-card">
      <div className="card-label" style={{ marginBottom: "20px", display:"flex", alignItems:"center", gap:"10px" }}>
        <span style={{ width:6,height:6,borderRadius:"50%",background:"#818cf8",boxShadow:"0 0 8px #818cf8",display:"inline-block" }} />
        Your Vault
      </div>

      <div className="search-row">
        <input
          type="text"
          className="addr-input"
          placeholder="Enter an address to view their files (leave blank for yours)"
        />
        <button className="btn-fetch" onClick={getdata}>
          Fetch Files
        </button>
      </div>

      {data.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🗂</div>
          <p className="empty-title">No files loaded yet</p>
          <p className="empty-sub">Upload a file or fetch an address above</p>
        </div>
      ) : (
        <div className="file-grid">
          {data.map((item, i) => (
            <a href={item} key={i} target="_blank" rel="noreferrer" className="file-item">
              <img
                src={item}
                alt={`file-${i}`}
                onError={(e) => { e.target.style.display = "none"; }}
              />
              <div className="file-item-overlay">
                <span className="file-open-hint">↗ Open</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default Display;
