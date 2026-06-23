import React, { useState, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useExpense } from '../context/ExpenseContext';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import BillPreview from './BillPreview';
import { fileToBase64, validateFileType } from '../utils/fileReader';

/**
 * Get initials from a full name
 */
const getInitials = (name) => {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
};

const ReportDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { reports, updateBillStatus, uploadBillFile } = useExpense();
  const report = reports.find(r => r.id === id);
  const [selectedBillIndex, setSelectedBillIndex] = useState(null);
  const [expenseTab, setExpenseTab] = useState('Expenses');
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRefs = useRef({});

  // Compute total amount dynamically
  const totalAmount = useMemo(() => {
    if (!report) return 0;
    return report.bills.reduce((sum, b) => sum + b.amount, 0);
  }, [report]);

  if (!report) {
    return (
      <div className="report-not-found">
        <p className="report-not-found__text">Report not found</p>
      </div>
    );
  }

  // Filter bills by search
  const filteredBills = report.bills.filter(bill => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      bill.name.toLowerCase().includes(q) ||
      bill.wallet.toLowerCase().includes(q) ||
      bill.category.toLowerCase().includes(q) ||
      bill.merchant.toLowerCase().includes(q)
    );
  });

  const handleFileUpload = async (billId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!validateFileType(file)) {
      alert('Invalid file type. Please upload JPG, JPEG, PNG, or PDF.');
      return;
    }

    try {
      const base64 = await fileToBase64(file);
      uploadBillFile(report.id, billId, base64, file.name);
    } catch (error) {
      console.error('File upload failed:', error);
      alert('Failed to upload file. Please try again.');
    }
  };

  const openBillPreview = (index) => {
    setSelectedBillIndex(index);
  };

  if (selectedBillIndex !== null) {
    return (
      <div className="reports-page">
        <BillPreview
          bills={report.bills}
          currentIndex={selectedBillIndex}
          reportId={report.id}
          onClose={() => setSelectedBillIndex(null)}
          onNavigate={setSelectedBillIndex}
        />
      </div>
    );
  }

  return (
    <div className="report-details">
      {/* Top Header Section */}
      <div className="report-details__top">
        {/* Breadcrumb */}
        <div
          className="report-details__breadcrumb"
          onClick={() => navigate('/')}
        >
          <span>←</span>
          <span className="report-details__breadcrumb-text">Bill Approver/Dec-2025/View Report</span>
        </div>

        {/* Employee Info Bar */}
        <div className="report-info-bar">
          <div className="report-info-bar__left">
            <div className="report-info-bar__employee">
              <div className="report-info-bar__avatar">
                {getInitials(report.employeeName)}
              </div>
              <div>
                <p className="report-info-bar__label">{report.employeeId}</p>
                <p className="report-info-bar__value">{report.employeeName}</p>
              </div>
            </div>
            <div>
              <p className="report-info-bar__label">Grade</p>
              <p className="report-info-bar__value">{report.grade}</p>
            </div>
            <div>
              <p className="report-info-bar__label">Department</p>
              <p className="report-info-bar__value">{report.department}</p>
            </div>
            <div>
              <p className="report-info-bar__label">Email ID</p>
              <p className="report-info-bar__value">{report.email}</p>
            </div>
          </div>
          <div className="report-info-bar__actions">
            <Button variant="outline" className="report-info-bar__icon-btn" aria-label="Download">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </Button>
            <Button variant="outline">Reject</Button>
            <Button variant="primary">Approve</Button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="report-details__content">
        <div className="report-details__main">
          {/* Report Title & Amounts */}
        <div className="report-title-row">
          <div className="report-title-row__left">
            <h2 className="report-title-row__name">{report.reportName}</h2>
            <Badge status={report.status} />
          </div>
          <div className="report-amounts">
            <div>
              <p className="report-amounts__label">Total Amount</p>
              <p className="report-amounts__total">Rs. {totalAmount.toLocaleString()}</p>
            </div>
            <div>
              <p className="report-amounts__label">Amount Approved</p>
              <p className="report-amounts__approved">Rs. {report.amountApproved.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Expenses / Mileage Expense Tabs + Toolbar */}
        <div className="report-toolbar">
          <Tabs
            tabs={['Expenses', 'Mileage Expense']}
            activeTab={expenseTab}
            onChange={setExpenseTab}
          />
          <div className="report-toolbar__actions">
            {/* Refresh */}
            <button className="report-toolbar__icon-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
            </button>
            {/* Sort */}
            <button className="report-toolbar__icon-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </button>
            {/* Search */}
            <div className="report-toolbar__search">
              <input
                type="text"
                placeholder="Search here..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="report-toolbar__search-input"
              />
              <svg className="report-toolbar__search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bills List */}
        {expenseTab === 'Expenses' ? (
          <div className="bills-list">
            {filteredBills.map((bill, index) => (
              <div key={bill.id} className="bill-card">
                <div className="bill-card__content">
                  {/* Checkbox */}
                  <input type="checkbox" className="bill-card__checkbox" />

                  {/* Preview Thumbnail / Upload Zone */}
                  <div
                    className="bill-card__thumbnail"
                    onClick={() => {
                      if (!bill.fileData && fileInputRefs.current[bill.id]) {
                        fileInputRefs.current[bill.id].click();
                      }
                    }}
                  >
                    {bill.fileData ? (
                      bill.fileData.startsWith('data:application/pdf') ? (
                        <div className="bill-card__thumbnail-pdf">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                          </svg>
                          <span className="bill-card__thumbnail-pdf-label">PDF</span>
                        </div>
                      ) : (
                        <img src={bill.fileData} alt="Bill" />
                      )
                    ) : (
                      <span className="bill-card__thumbnail-placeholder">Preview</span>
                    )}
                    <input
                      ref={(el) => (fileInputRefs.current[bill.id] = el)}
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="sr-only"
                      onChange={(e) => handleFileUpload(bill.id, e)}
                    />
                  </div>

                  {/* Bill Details Grid */}
                  <div className="bill-card__details">
                    <div className="bill-card__grid">
                      {/* Column 1: Name & Status */}
                      <div>
                        <p className="bill-card__label">Uploaded on - {bill.date}</p>
                        <p className="bill-card__value bill-card__value--mt">{bill.name}</p>
                        {bill.status === 'Pending' ? (
                          <div className="bill-card__actions">
                            <button
                              className="bill-card__action-btn bill-card__action-btn--reject"
                              onClick={(e) => { e.stopPropagation(); updateBillStatus(report.id, bill.id, 'Rejected'); }}
                            >
                              Reject
                            </button>
                            <button
                              className="bill-card__action-btn bill-card__action-btn--accept"
                              onClick={(e) => { e.stopPropagation(); updateBillStatus(report.id, bill.id, 'Approved'); }}
                            >
                              Accept
                            </button>
                          </div>
                        ) : (
                          <div className="bill-card__status"><Badge status={bill.status} /></div>
                        )}
                      </div>

                      {/* Column 2: Wallet & Merchant */}
                      <div>
                        <p className="bill-card__label">Wallet</p>
                        <p className="bill-card__value">{bill.wallet}</p>
                        <p className="bill-card__label bill-card__label--mt">Merchant</p>
                        <p className="bill-card__value">{bill.merchant}</p>
                      </div>

                      {/* Column 3: Category */}
                      <div>
                        <p className="bill-card__label">Category</p>
                        <p className="bill-card__value">{bill.category}</p>
                      </div>

                      {/* Column 4: Amount & View Details */}
                      <div className="bill-card__amount-col">
                        <div>
                          <p className="bill-card__label">Amount</p>
                          <p className="bill-card__amount">Rs. {bill.amount.toLocaleString()}</p>
                        </div>
                        <button
                          onClick={() => openBillPreview(index)}
                          className="bill-card__view-link"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="report-empty">
            <p>No mileage expenses found</p>
          </div>
        )}
      </div>

      {/* Right Sidebar Panel */}
      <div className="report-sidebar">
        <div className="report-sidebar__card">
          {/* Approver */}
          <div className="report-sidebar__section">
            <p className="report-sidebar__label">Approver:</p>
            <div className="report-sidebar__approver">
              <span className="report-sidebar__approver-avatar">
                {getInitials(report.approver)}
              </span>
              <span className="report-sidebar__approver-name">{report.approver}</span>
            </div>
            <button className="report-sidebar__link">
              View Report History
            </button>
          </div>

          {/* Wallet Policies */}
          <div className="report-sidebar__section">
            <p className="report-sidebar__label">Wallet Policies</p>
            <p className="report-sidebar__value">Food Wallet, Travel Wallet</p>
          </div>

          {/* Additional Documents */}
          <div className="report-sidebar__section">
            <p className="report-sidebar__label">Additional Documents</p>
            <p className="report-sidebar__text">-</p>
          </div>
        </div>
      </div>
      </div>

    </div>
  );
};

export default ReportDetails;