import React, { createContext, useState, useEffect, useContext } from 'react';

const ExpenseContext = createContext();


const generateInitialData = () => [
  {
    id: 'RPT-01',
    srNo: '01',
    employeeName: 'Saksham Agarwal',
    employeeId: 'Emp. ID - 0001',
    employeeInitials: 'SA',
    reportName: 'Dec Report - 1',
    date: '30/12/2025',
    billsCount: 32,
    approver: 'Tanish Shah',
    approverInitials: 'SA',
    status: 'Pending',
    amount: 10000,
    department: 'Technology',
    email: 'sakshamagarwal@giftryt.com',
    grade: 'II',
    amountApproved: 5000,
    bills: [
      {
        id: 'B-1', date: '10/12/2025', name: 'Air Travel Expense',
        wallet: 'Travel Wallet', category: 'Air Travel', merchant: 'Ixigo',
        amount: 10000, status: 'Pending', fileData: null, fileName: null,
        clientName: 'Sai Enterprise', projectId: 'PJ-0001', remarks: '-',
        comments: [
          { id: 'C-1', author: 'Saksham Agarwal', initials: 'SA', timestamp: '10/12/2025, 03:25 pm', text: 'The bill amount is in CNY and is converted to INR.' },
          { id: 'C-2', author: 'Tanish Shah', initials: 'SA', timestamp: '10/12/2025, 04:05 pm', text: 'The bill image is not clear, please upload a clear bill.' },
          { id: 'C-3', author: 'Saksham Agarwal', initials: 'SA', timestamp: '10/12/2025, 03:25 pm', text: 'Sure, i have re-uploaded the bill.' },
        ]
      },
      {
        id: 'B-2', date: '11/12/2025', name: 'Hotel Booking',
        wallet: 'Travel Wallet', category: 'Accommodation', merchant: 'Make My Trip',
        amount: 5000, status: 'Approved', fileData: null, fileName: null,
        clientName: 'Sai Enterprise', projectId: 'PJ-0001', remarks: '-',
        comments: []
      },
      {
        id: 'B-3', date: '12/12/2025', name: 'Food',
        wallet: 'Food Wallet', category: 'Food', merchant: 'Swiggy',
        amount: 600, status: 'Rejected', fileData: null, fileName: null,
        clientName: 'Sai Enterprise', projectId: 'PJ-0001', remarks: '-',
        comments: []
      },
    ]
  },
  {
    id: 'RPT-03',
    srNo: '03',
    employeeName: 'Priya Mehta',
    employeeId: 'Emp. ID - 0002',
    employeeInitials: 'SA',
    reportName: 'Dec Report - 2',
    date: '31/12/2025',
    billsCount: 28,
    approver: 'Arjun Patel',
    approverInitials: 'SA',
    status: 'Approved',
    amount: 8000,
    department: 'Marketing',
    email: 'priyamehta@giftryt.com',
    grade: 'III',
    amountApproved: 8000,
    bills: [
      {
        id: 'B-4', date: '15/12/2025', name: 'Client Dinner',
        wallet: 'Food Wallet', category: 'Food', merchant: 'Zomato',
        amount: 3000, status: 'Approved', fileData: null, fileName: null,
        clientName: 'Tech Corp', projectId: 'PJ-0002', remarks: '-',
        comments: []
      },
      {
        id: 'B-5', date: '18/12/2025', name: 'Cab Fare',
        wallet: 'Travel Wallet', category: 'Local Travel', merchant: 'Uber',
        amount: 2500, status: 'Approved', fileData: null, fileName: null,
        clientName: 'Tech Corp', projectId: 'PJ-0002', remarks: '-',
        comments: []
      },
      {
        id: 'B-6', date: '20/12/2025', name: 'Office Supplies',
        wallet: 'Misc Wallet', category: 'Supplies', merchant: 'Amazon',
        amount: 2500, status: 'Approved', fileData: null, fileName: null,
        clientName: 'Tech Corp', projectId: 'PJ-0002', remarks: '-',
        comments: []
      },
    ]
  },
  {
    id: 'RPT-02',
    srNo: '02',
    employeeName: 'Priya Mehta',
    employeeId: 'Emp. ID - 0002',
    employeeInitials: 'SA',
    reportName: 'Dec Report - 1',
    date: '31/12/2025',
    billsCount: 28,
    approver: 'Arjun Patel',
    approverInitials: 'SA',
    status: 'Rejected',
    amount: 8000,
    department: 'Marketing',
    email: 'priyamehta@giftryt.com',
    grade: 'III',
    amountApproved: 0,
    bills: [
      {
        id: 'B-7', date: '10/12/2025', name: 'Flight Booking',
        wallet: 'Travel Wallet', category: 'Air Travel', merchant: 'MakeMyTrip',
        amount: 5000, status: 'Rejected', fileData: null, fileName: null,
        clientName: 'Innovate Ltd', projectId: 'PJ-0003', remarks: 'Invalid receipt',
        comments: []
      },
      {
        id: 'B-8', date: '12/12/2025', name: 'Hotel Stay',
        wallet: 'Travel Wallet', category: 'Accommodation', merchant: 'OYO',
        amount: 3000, status: 'Rejected', fileData: null, fileName: null,
        clientName: 'Innovate Ltd', projectId: 'PJ-0003', remarks: 'Duplicate entry',
        comments: []
      },
    ]
  },
  {
    id: 'RPT-04',
    srNo: '04',
    employeeName: 'Anjali Singh',
    employeeId: 'Emp. ID - 0003',
    employeeInitials: 'SA',
    reportName: 'Dec Report - 1',
    date: '01/01/2026',
    billsCount: 45,
    approver: 'Meera Jain',
    approverInitials: 'SA',
    status: 'Partially Approved',
    amount: 12000,
    department: 'Finance',
    email: 'anjalisingh@giftryt.com',
    grade: 'I',
    amountApproved: 7000,
    bills: [
      {
        id: 'B-9', date: '22/12/2025', name: 'Conference Fee',
        wallet: 'Misc Wallet', category: 'Events', merchant: 'EventBrite',
        amount: 5000, status: 'Approved', fileData: null, fileName: null,
        clientName: 'Global Inc', projectId: 'PJ-0004', remarks: '-',
        comments: []
      },
      {
        id: 'B-10', date: '25/12/2025', name: 'Travel Insurance',
        wallet: 'Travel Wallet', category: 'Insurance', merchant: 'ICICI Lombard',
        amount: 4000, status: 'Pending', fileData: null, fileName: null,
        clientName: 'Global Inc', projectId: 'PJ-0004', remarks: '-',
        comments: []
      },
      {
        id: 'B-11', date: '28/12/2025', name: 'Team Lunch',
        wallet: 'Food Wallet', category: 'Food', merchant: 'Swiggy',
        amount: 3000, status: 'Approved', fileData: null, fileName: null,
        clientName: 'Global Inc', projectId: 'PJ-0004', remarks: '-',
        comments: []
      },
    ]
  },
  {
    id: 'RPT-05',
    srNo: '05',
    employeeName: 'Priya Singh',
    employeeId: 'Emp. ID - 0004',
    employeeInitials: 'SA',
    reportName: 'Dec Report - 1',
    date: '02/01/2026',
    billsCount: 30,
    approver: 'Nina Kaur',
    approverInitials: 'SA',
    status: 'Approved',
    amount: 9000,
    department: 'HR',
    email: 'priyasingh@giftryt.com',
    grade: 'II',
    amountApproved: 9000,
    bills: [
      {
        id: 'B-12', date: '05/12/2025', name: 'Recruitment Drive',
        wallet: 'Misc Wallet', category: 'Events', merchant: 'Naukri',
        amount: 4000, status: 'Approved', fileData: null, fileName: null,
        clientName: 'HR Solutions', projectId: 'PJ-0005', remarks: '-',
        comments: []
      },
      {
        id: 'B-13', date: '10/12/2025', name: 'Stationery',
        wallet: 'Misc Wallet', category: 'Supplies', merchant: 'Flipkart',
        amount: 2000, status: 'Approved', fileData: null, fileName: null,
        clientName: 'HR Solutions', projectId: 'PJ-0005', remarks: '-',
        comments: []
      },
      {
        id: 'B-14', date: '15/12/2025', name: 'Team Outing',
        wallet: 'Food Wallet', category: 'Food', merchant: 'Dineout',
        amount: 3000, status: 'Approved', fileData: null, fileName: null,
        clientName: 'HR Solutions', projectId: 'PJ-0005', remarks: '-',
        comments: []
      },
    ]
  }
];

export const ExpenseProvider = ({ children }) => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const storedReports = localStorage.getItem('expenseReports');
    if (storedReports) {
      setReports(JSON.parse(storedReports));
    } else {
      const initialData = generateInitialData();
      setReports(initialData);
      localStorage.setItem('expenseReports', JSON.stringify(initialData));
    }
  }, []);

  const saveReports = (updatedReports) => {
    setReports(updatedReports);
    localStorage.setItem('expenseReports', JSON.stringify(updatedReports));
  };

  /**
   * Update the status of a specific bill within a report
   */
  const updateBillStatus = (reportId, billId, newStatus) => {
    const updated = reports.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          bills: r.bills.map(b => b.id === billId ? { ...b, status: newStatus } : b)
        };
      }
      return r;
    });
    saveReports(updated);
  };

  /**
   * Upload a file (as base64 data URL) for a specific bill
   */
  const uploadBillFile = (reportId, billId, fileData, fileName) => {
    const updated = reports.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          bills: r.bills.map(b =>
            b.id === billId ? { ...b, fileData, fileName } : b
          )
        };
      }
      return r;
    });
    saveReports(updated);
  };

  /**
   * Remove the uploaded file from a specific bill
   */
  const removeBillFile = (reportId, billId) => {
    const updated = reports.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          bills: r.bills.map(b =>
            b.id === billId ? { ...b, fileData: null, fileName: null } : b
          )
        };
      }
      return r;
    });
    saveReports(updated);
  };

  /**
   * Add a comment to a specific bill
   */
  const addComment = (reportId, billId, commentText) => {
    const newComment = {
      id: `C-${Date.now()}`,
      author: 'You',
      initials: 'YO',
      timestamp: new Date().toLocaleString('en-IN', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: true
      }),
      text: commentText,
    };

    const updated = reports.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          bills: r.bills.map(b =>
            b.id === billId
              ? { ...b, comments: [...(b.comments || []), newComment] }
              : b
          )
        };
      }
      return r;
    });
    saveReports(updated);
  };

  return (
    <ExpenseContext.Provider value={{
      reports,
      updateBillStatus,
      uploadBillFile,
      removeBillFile,
      addComment,
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => useContext(ExpenseContext);