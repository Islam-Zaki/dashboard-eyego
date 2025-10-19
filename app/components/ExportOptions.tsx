"use client";

import React from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import type { User } from '@/lib/features/users/usersSlice';

interface ExportOptionsProps {
  users: User[];
}

export const ExportOptions: React.FC<ExportOptionsProps> = ({ users }) => {
  const exportToPdf = () => {
    const doc = new jsPDF();
    doc.text("User Data", 14, 16);

    const tableColumn = ["ID", "Name", "Email", "Role", "Department", "Status", "Age", "Join Date", "Country"];
    const tableRows = users.map(user => [
      user.id,
      user.name,
      user.email,
      user.role,
      user.department,
      user.status,
      user.age,
      user.joinDate,
      user.country,
    ]);

    autoTable(doc, { head: [tableColumn], body: tableRows, startY: 20 });
    doc.save("users.pdf");
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(users);
    const workbook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' });
    saveAs(data, 'users.xlsx');
  };

  return (
    <div className="mb-4 flex space-x-2">
      <button
        onClick={exportToPdf}
        className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
      >
        Export to PDF
      </button>
      <button
        onClick={exportToExcel}
        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
      >
        Export to Excel
      </button>
    </div>
  );
};
