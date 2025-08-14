import React, { useState } from "react";

const Profile = () => {
  const [showProfile, setShowProfile] = useState(false);

  const handleClick = () => {
    setShowProfile(true);
  };

  return (
    <div>
      <button
        onClick={handleClick}
        style={{
          backgroundColor: "blue",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Show Profile
      </button>
      {showProfile && (
        <div style={{ marginTop: "10px" }}>
          Name: Anis Bobade<br />
          Email: anis@example.com
        </div>
      )}
    </div>
  );
};

export default Profile;
