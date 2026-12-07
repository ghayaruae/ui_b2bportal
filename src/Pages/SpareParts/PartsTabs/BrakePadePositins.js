import React from 'react'

const BrakePadePositins = ({ positions, selectedPositions, togglePosition }) => {
    return (
        <>
            {positions && positions.length > 0 &&
                <div className="col-lg-12 mt-2">
                    <span style={{ fontWeight: 500 }}>Fitting Position</span>
                    <div className="mt-2" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                        {positions.map((position, index) => (
                            <div
                                key={index}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "15px",
                                    background: "#f8f9fa",
                                    borderRadius: "10px",
                                    padding: "8px 8px",
                                    minWidth: "220px",
                                    border: selectedPositions.includes(position.position) ? "2px solid #007bff" : "none"
                                }}
                                onClick={() => togglePosition(position.position)}
                            >
                                {/* Image */}
                                <img
                                    src={position.image}
                                    alt={position.position}
                                    style={{ width: "60px", height: "auto", objectFit: "contain" }}
                                />

                                {/* Position name */}
                                <span style={{ fontSize: "12px", fontWeight: "500", color: "#0d1f2a" }}>
                                    {position.position}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            }
        </>
    )
}

export default BrakePadePositins
