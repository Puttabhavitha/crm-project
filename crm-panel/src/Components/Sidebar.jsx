import React from 'react';

const Sidebar = () => {
  return (
    <div style={{ width: '250px', backgroundColor: '#1e1e2f', color: '#fff', height: '100vh' }}>
      <h2 style={{ padding: '20px' }}>CRM Panel</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {["Dashboard", "BA Agreement", "Pre-Design", "Design", "Bill Of Quantity", "Pre Execution", "Execution"].map(item => (
          <li key={item} style={{ padding: '15px 20px', backgroundColor: item === "BA Agreement" ? "#da38ff" : "transparent" }}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;

