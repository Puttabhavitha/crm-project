import React, { useState } from 'react';
import ProjectRow from './ProjectRow';

const projectData = [
  { id: 'PRJ-001', name: 'Villa Construction', customer: 'John Smith', date: '2024-09-15', amount: '₹25,00,000', type: 'Construction' },
  { id: 'PRJ-002', name: 'Office Interior Design', customer: 'ABC Corp', date: '2024-11-10', amount: '₹15,00,000', type: 'Interior' },
  { id: 'PRJ-003', name: 'Residential Complex', customer: 'XYZ Developers', date: '2024-08-01', amount: '₹1,00,00,000', type: 'Construction' },
];

const ProjectTable = () => {
  const [search, setSearch] = useState('');

  const filteredProjects = projectData.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h2>Projects</h2>
      <div style={{ display: 'flex', marginBottom: '20px', gap: '10px' }}>
        <select><option>All Project Types</option></select>
        <select><option>All Status</option></select>
        <input placeholder="Search projects..." onChange={e => setSearch(e.target.value)} />
        <button style={{ marginLeft: 'auto', backgroundColor: '#8b5cf6', color: '#fff', padding: '5px 10px' }}>+ New Project</button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f3f4f6' }}>
            <th>#</th><th>Project Name</th><th>Customer</th><th>Booked Date</th><th>Amount</th><th>Type</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredProjects.map((project, index) => <ProjectRow key={index} data={project} />)}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectTable;
