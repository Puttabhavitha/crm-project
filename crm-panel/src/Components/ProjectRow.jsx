import React from 'react';

const ProjectRow = ({ data }) => {
  return (
    <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
      <td>{data.id}</td>
      <td>{data.name}</td>
      <td>{data.customer}</td>
      <td>{data.date}</td>
      <td>{data.amount}</td>
      <td>
        <span style={{
          backgroundColor: data.type === 'Construction' ? '#10b981' : '#a855f7',
          color: '#fff',
          padding: '4px 8px',
          borderRadius: '12px',
        }}>
          {data.type}
        </span>
      </td>
      <td>
        <button style={{ marginRight: '8px' }}>👁 View</button>
        <button>✏️ Edit</button>
      </td>
    </tr>
  );
};

export default ProjectRow;
