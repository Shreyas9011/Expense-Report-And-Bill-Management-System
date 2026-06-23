import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExpense } from '../context/ExpenseContext';
import Badge from '../components/ui/Badge';

/**
 * Get initials from a full name (e.g., "Saksham Agarwal" → "SA")
 */
const getInitials = (name) => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const ReportsList = () => {
  const { reports } = useExpense();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter reports based on active tab and search query
  const filteredReports = useMemo(() => {
    let filtered = reports;

    // Tab filter
    if (activeTab === 'pending') {
      filtered = filtered.filter(r => r.status === 'Pending');
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(r =>
        r.employeeName.toLowerCase().includes(q) ||
        r.reportName.toLowerCase().includes(q) ||
        r.approver.toLowerCase().includes(q)
      );
    }

    return filtered;
  }, [reports, activeTab, searchQuery]);

  const pendingCount = reports.filter(r => r.status === 'Pending').length;

  return (
    <div className="reports-page">
      <div className="reports-page__header">
        {/* Breadcrumb */}
        <div className="reports-page__breadcrumb">
          <span>←</span>
          <span>Bill Approver/Dec-2025</span>
        </div>

        <h1 className="reports-page__title">Reports</h1>
      </div>


        {/* Tabs & Toolbar */}
        <div className="reports-toolbar">
          <div className="reports-tabs">
            <button
              className={`reports-tab-btn${activeTab === 'pending' ? ' reports-tab-btn--active' : ''}`}
              onClick={() => setActiveTab('pending')}
            >
              Pending ({String(pendingCount).padStart(2, '0')})
            </button>
            <button
              className={`reports-tab-btn reports-tab-btn--all${activeTab === 'all' ? ' reports-tab-btn--active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Reports ({reports.length})
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 5l3 3 3-3" />
              </svg>
            </button>
          </div>

          <div className="reports-actions">
            {/* Refresh icon */}
            <button className="reports-icon-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
            </button>
            {/* Sort icon */}
            <button className="reports-icon-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </button>
            {/* Search */}
            <div className="reports-search">
              <input
                type="text"
                placeholder="Search here..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="reports-search__input"
              />
              <svg className="reports-search__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
          </div>
        </div>

        <div className="reports-divider" />

        {/* Table */}
        <div className="reports-table-wrapper">
          <table className="reports-table">
            <thead>
              <tr>
                <th>SR NO.</th>
                <th>EMPLOYEE NAME</th>
                <th>REIMBURSEMENT REPORT</th>
                <th>NO. OF BILLS</th>
                <th>APPROVER</th>
                <th>STATUS</th>
                <th>AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  onClick={() => navigate(`/report/${report.id}`)}
                >
                  <td>{report.srNo}</td>
                  <td>
                    <div className="reports-employee">
                      <div className="reports-employee__avatar">
                        {getInitials(report.employeeName)}
                      </div>
                      <div>
                        <p className="reports-employee__name">{report.employeeName}</p>
                        <p className="reports-employee__id">{report.employeeId}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <p className="reports-report-name">{report.reportName}</p>
                    <p className="reports-report-date">Uploaded on - {report.date}</p>
                  </td>
                  <td>{report.billsCount}</td>
                  <td>
                    <div className="reports-approver">
                      <span className="reports-approver__avatar">
                        {getInitials(report.approver)}
                      </span>
                      <span className="reports-approver__name">{report.approver}</span>
                    </div>
                  </td>
                  <td><Badge status={report.status} /></td>
                  <td className="reports-amount">Rs. {report.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

    </div>
  );
};

export default ReportsList;