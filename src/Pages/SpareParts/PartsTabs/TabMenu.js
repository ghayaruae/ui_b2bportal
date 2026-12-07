import React from 'react'

const TabMenu = ({ activeTab, setActiveTab }) => {
    return (
        <div className="d-flex justify-content-center mb-2">



            <style>
                {`
/* ===== Container ===== */
.crossfit-tabs {
  display: inline-flex;
  background: linear-gradient(180deg, #122836, #0c1b24);
  border-radius: 10px;
  padding: 4px;
  gap: 4px;
}

/* ===== Tab Button ===== */
.crossfit-tab-btn {
  border: none;
  background: transparent;
  color: #cfd8dc;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 22px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  white-space: nowrap;
  position: relative;
  transition:
    background 0.25s ease,
    box-shadow 0.25s ease,
    transform 0.2s ease,
    color 0.2s ease;
}

/* Icon */
.crossfit-tab-btn i {
  font-size: 13px;
  transition: transform 0.25s ease;
}

/* Hover (inactive) */
.crossfit-tab-btn:not(.active):hover {
  background: rgba(255,255,255,0.05);
  transform: translateY(-1px);
}

/* ===== Active ===== */
.crossfit-tab-btn.active {
  background: linear-gradient(135deg, #cc000b, #9e0007);
  color: #fff;
  box-shadow: 0 4px 10px rgba(204,0,11,0.35);
}

/* Subtle glow */
.crossfit-tab-btn.active::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 6px;
  box-shadow: 0 0 14px rgba(204,0,11,0.4);
  opacity: 0;
  animation: glowPulse 2.8s ease-in-out infinite;
}

@keyframes glowPulse {
  0%, 100% { opacity: 0.15; }
  50% { opacity: 0.4; }
}

/* Active hover */
.crossfit-tab-btn.active:hover {
  filter: brightness(1.05);
  transform: translateY(-2px);
}
`}
            </style>
            <div className="crossfit-tabs">
                <button
                    type="button"
                    className={`crossfit-tab-btn ${activeTab === "AFM" ? "active" : ""}`}
                    onClick={() => setActiveTab("AFM")}
                >
                    <i className="fas fa-tools"></i>
                    AFM Parts
                </button>

                <button
                    type="button"
                    className={`crossfit-tab-btn ${activeTab === "OEM" ? "active" : ""}`}
                    onClick={() => setActiveTab("OEM")}
                >
                    <i className="fas fa-industry"></i>
                    OE Parts
                </button>
            </div>
        </div>
    )
}

export default TabMenu
