import React, { useState, useRef } from 'react';
import { useExpense } from '../context/ExpenseContext';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import Badge from '../components/ui/Badge';
import { fileToBase64, validateFileType } from '../utils/fileReader';

const BillPreview = ({ bills, currentIndex, reportId, onClose, onNavigate }) => {
  const [tab, setTab] = useState('Details');
  const [commentText, setCommentText] = useState('');
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const fileInputRef = useRef(null);
  
  const { updateBillStatus, uploadBillFile, removeBillFile, addComment } = useExpense();
  
  const bill = bills[currentIndex];
  if (!bill) return null;



  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!validateFileType(file)) {
      alert('Invalid file type. Please upload JPG, JPEG, PNG, or PDF.');
      return;
    }

    try {
      const base64 = await fileToBase64(file);
      uploadBillFile(reportId, bill.id, base64, file.name);
    } catch (error) {
      console.error('File upload failed:', error);
      alert('Failed to upload file. Please try again.');
    }
  };

  const handleDownload = () => {
    if (!bill.fileData) return;
    const a = document.createElement('a');
    a.href = bill.fileData;
    a.download = bill.fileName || `bill-${bill.id}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleAddComment = () => {
    if (commentText.trim()) {
      addComment(reportId, bill.id, commentText);
      setCommentText('');
    }
  };

  return (
    <div className="bill-preview">
        {/* Header */}
        <div className="bill-preview__header">
          <div className="bill-preview__header-left">
            <h2 className="bill-preview__title">
              Expense Details ({currentIndex + 1} of {bills.length})
            </h2>

          </div>
          <button onClick={onClose} className="bill-preview__close-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="bill-preview__body">
          {/* Left Preview Pane */}
          <div className="bill-preview__left">
            <div 
              className={`bill-preview__upload-zone${bill.fileData ? ' bill-preview__upload-zone--has-file' : ''}`}
              onClick={() => {
                if (!bill.fileData && fileInputRef.current) {
                  fileInputRef.current.click();
                }
              }}
            >
              {bill.fileData ? (
                bill.fileData.startsWith('data:application/pdf') ? (
                  <div className="bill-preview__pdf-preview">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                    <span className="bill-preview__pdf-name">PDF Document</span>
                    <span className="bill-preview__pdf-label">{bill.fileName}</span>
                  </div>
                ) : (
                  <div 
                    className="bill-preview__image-container"
                    style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
                  >
                    <img 
                      src={bill.fileData} 
                      alt="Bill Preview" 
                      className="bill-preview__image"
                      draggable="false"
                    />
                  </div>
                )
              ) : (
                <div className="bill-preview__upload-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <span>Click to upload bill image</span>
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                className="sr-only"
                onChange={handleFileUpload}
              />
            </div>

            {/* Image Toolbar */}
            <div className="bill-preview__image-toolbar">
              <button className="bill-preview__toolbar-preview-btn">
                Preview
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <button 
                className="bill-preview__toolbar-btn"
                onClick={() => { if(fileInputRef.current) fileInputRef.current.click() }}
                title="Upload"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <div className="bill-preview__toolbar-divider"></div>
              <button 
                className="bill-preview__toolbar-btn"
                onClick={() => setZoom(z => Math.min(z + 0.25, 3))}
                disabled={!bill.fileData || bill.fileData.startsWith('data:application/pdf')}
                title="Zoom In"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </button>
              <button 
                className="bill-preview__toolbar-btn"
                onClick={() => setZoom(z => Math.max(z - 0.25, 0.5))}
                disabled={!bill.fileData || bill.fileData.startsWith('data:application/pdf')}
                title="Zoom Out"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </button>
              <button 
                className="bill-preview__toolbar-btn"
                onClick={() => setRotation(r => r - 90)}
                disabled={!bill.fileData || bill.fileData.startsWith('data:application/pdf')}
                title="Rotate Left"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
              <button 
                className="bill-preview__toolbar-btn"
                onClick={() => setRotation(r => r + 90)}
                disabled={!bill.fileData || bill.fileData.startsWith('data:application/pdf')}
                title="Rotate Right"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12a9 9 0 1 1-9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
              </button>
              <button 
                className="bill-preview__toolbar-btn"
                onClick={handleDownload}
                disabled={!bill.fileData}
                title="Download"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </button>
              <button 
                className="bill-preview__toolbar-btn bill-preview__toolbar-btn--delete"
                onClick={() => {
                  if(confirm('Are you sure you want to remove this uploaded bill?')) {
                    removeBillFile(reportId, bill.id);
                    setZoom(1);
                    setRotation(0);
                  }
                }}
                disabled={!bill.fileData}
                title="Delete"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Details Pane */}
          <div className="bill-preview__right">
            <div className="bill-preview__right-header">
              <div className="bill-preview__right-top">
                <div>
                  <p className="bill-preview__upload-date">Uploaded on - {bill.date}</p>
                  <h3 className="bill-preview__bill-name">{bill.name}</h3>
                </div>
                <Badge status={bill.status} />
              </div>
              
              <div className="bill-preview__amount-section">
                <p className="bill-preview__amount-label">Amount</p>
                <p className="bill-preview__amount-value">Rs. {bill.amount.toLocaleString()}</p>
              </div>

              {bill.status === 'Pending' && (
                <div className="bill-preview__bill-actions">
                  <Button variant="danger" onClick={() => updateBillStatus(reportId, bill.id, 'Rejected')}>Reject</Button>
                  <Button variant="success" onClick={() => updateBillStatus(reportId, bill.id, 'Approved')}>Accept</Button>
                </div>
              )}

              <Tabs
                tabs={['Details', 'Comments']}
                activeTab={tab}
                onChange={setTab}
              />
            </div>

            <div className="bill-preview__right-content">
              {tab === 'Details' ? (
                <div className="bill-preview__details-grid">
                  <div>
                    <p className="bill-preview__detail-label">Client Name</p>
                    <p className="bill-preview__detail-value">{bill.clientName || 'Sai Enterprise'}</p>
                  </div>
                  <div>
                    <p className="bill-preview__detail-label">Project ID</p>
                    <p className="bill-preview__detail-value">{bill.projectId || 'PJ-0001'}</p>
                  </div>
                  <div>
                    <p className="bill-preview__detail-label">Wallet</p>
                    <p className="bill-preview__detail-value">{bill.wallet}</p>
                  </div>
                  <div>
                    <p className="bill-preview__detail-label">Category</p>
                    <p className="bill-preview__detail-value">{bill.category}</p>
                  </div>
                  <div>
                    <p className="bill-preview__detail-label">Merchant</p>
                    <p className="bill-preview__detail-value">{bill.merchant}</p>
                  </div>
                  <div className="bill-preview__detail--full">
                    <p className="bill-preview__detail-label">Remarks</p>
                    <p className="bill-preview__detail-value bill-preview__detail-value--dark">{bill.remarks || '-'}</p>
                  </div>
                </div>
              ) : (
                <div className="bill-preview__comments">
                  <div className="bill-preview__comments-list">
                    {bill.comments && bill.comments.length > 0 ? (
                      bill.comments.map(comment => (
                        <div key={comment.id} className="bill-preview__comment">
                          <div className="bill-preview__comment-header">
                            <div className="bill-preview__comment-author-chip">
                              <div className="bill-preview__comment-avatar">
                                {comment.initials}
                              </div>
                              <span className="bill-preview__comment-author">{comment.author}</span>
                            </div>
                            <span className="bill-preview__comment-time">{comment.timestamp}</span>
                          </div>
                          <p className="bill-preview__comment-text">{comment.text}</p>
                        </div>
                      ))
                    ) : (
                      <p className="bill-preview__no-comments">No comments yet.</p>
                    )}
                  </div>
                  
                  <div className="bill-preview__comment-input-wrapper">
                    <input 
                      type="text" 
                      placeholder="Add New Comment" 
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                      className="bill-preview__comment-input" 
                    />
                    <button 
                      onClick={handleAddComment}
                      disabled={!commentText.trim()}
                      className="bill-preview__comment-submit"
                    >
                      Add
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
    </div>
  );
};

export default BillPreview;