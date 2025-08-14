import React, { useState } from 'react';
import AdminNavbar from './AdminNavbar';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <AdminNavbar />
      <main className="p-4 lg:p-8">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;