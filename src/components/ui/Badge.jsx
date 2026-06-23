import React from 'react';

const Badge = ({ status }) => {
  const getModifier = () => {
    switch (status) {
      case 'Pending': return 'pending';
      case 'Approved': return 'approved';
      case 'Rejected': return 'rejected';
      case 'Partially Approved': return 'partially-approved';
      default: return 'default';
    }
  };

  return (
    <span className={`badge badge--${getModifier()}`}>
      {status}
    </span>
  );
};

export default Badge;