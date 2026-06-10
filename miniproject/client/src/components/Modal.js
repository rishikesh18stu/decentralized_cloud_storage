import { useEffect } from "react";
import "./Modal.css";

const Modal = ({ setModalOpen, contract }) => {
  const sharing = async () => {
    const address = document.querySelector(".modal-address").value.trim();
    if (!address) { alert("Please enter an address."); return; }
    try {
      const tx = await contract.allow(address);
      await tx.wait();
      alert("✅ Access granted to " + address);
      setModalOpen(false);
    } catch (err) {
      alert("Failed to grant access: " + err.message);
    }
  };

  const revoking = async () => {
    const select  = document.querySelector("#selectNumber");
    const selected = select.value;
    if (!selected) { alert("Select an address to revoke."); return; }
    try {
      const tx = await contract.disallow(selected);
      await tx.wait();
      alert("🚫 Access revoked from " + selected);
      setModalOpen(false);
    } catch (err) {
      alert("Failed to revoke: " + err.message);
    }
  };

  useEffect(() => {
    const accessList = async () => {
      try {
        const list   = await contract.shareAccess();
        const select = document.querySelector("#selectNumber");
        while (select.options.length > 1) select.remove(1);
        list.forEach((opt) => {
          const el = document.createElement("option");
          el.textContent = `${opt.user.slice(0,6)}…${opt.user.slice(-4)}  ${opt.access ? "✅" : "❌"}`;
          el.value = opt.user;
          select.appendChild(el);
        });
      } catch (err) {
        console.error("Access list error:", err);
      }
    };
    if (contract) accessList();
  }, [contract]);

  return (
    <div className="modalBackground" onClick={(e) => e.target.className === "modalBackground" && setModalOpen(false)}>
      <div className="modalContainer">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-icon">🔗</div>
          <div>
            <div className="modal-title-text">Manage Access</div>
            <div className="modal-sub">Grant or revoke file access</div>
          </div>
        </div>
        <div className="modal-divider" />

        {/* Grant */}
        <div className="input-label">Grant access to address</div>
        <input
          type="text"
          className="modal-address"
          placeholder="0x..."
        />

        {/* Revoke */}
        <div className="input-label">Revoke access</div>
        <select id="selectNumber" className="access-select">
          <option value="">— People with access —</option>
        </select>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn-modal btn-cancel" onClick={() => setModalOpen(false)}>
            Cancel
          </button>
          <button className="btn-modal btn-revoke" onClick={revoking}>
            Revoke
          </button>
          <button className="btn-modal btn-share" onClick={sharing}>
            Share →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
