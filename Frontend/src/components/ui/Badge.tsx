import React from 'react';
import {
  RideStatus,
  DriverVerificationStatus,
  DriverAvailabilityStatus,
  UserRole,
} from '../../types';

interface BadgeProps {
  status?: RideStatus | DriverVerificationStatus | DriverAvailabilityStatus | UserRole | string;
  variant?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'accent';
  size?: 'sm' | 'md';
  children?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  status,
  variant,
  size = 'md',
  children,
  className = '',
}) => {
  let resolvedVariant = variant || 'neutral';
  let label = children;

  if (status) {
    switch (status) {
      // Ride Statuses
      case 'REQUESTED':
      case 'SEARCHING':
        resolvedVariant = 'warning';
        label = label || (status === 'SEARCHING' ? 'Searching Driver' : 'Requested');
        break;
      case 'DRIVER_ASSIGNED':
      case 'DRIVER_ARRIVED':
        resolvedVariant = 'info';
        label = label || (status === 'DRIVER_ASSIGNED' ? 'Driver Assigned' : 'Driver Arrived');
        break;
      case 'IN_PROGRESS':
        resolvedVariant = 'accent';
        label = label || 'In Progress';
        break;
      case 'COMPLETED':
        resolvedVariant = 'success';
        label = label || 'Completed';
        break;
      case 'CANCELLED':
        resolvedVariant = 'danger';
        label = label || 'Cancelled';
        break;

      // Driver Verification
      case 'PENDING':
        resolvedVariant = 'warning';
        label = label || 'Pending Approval';
        break;
      case 'APPROVED':
        resolvedVariant = 'success';
        label = label || 'Verified Driver';
        break;
      case 'REJECTED':
        resolvedVariant = 'danger';
        label = label || 'Rejected';
        break;
      case 'SUSPENDED':
        resolvedVariant = 'danger';
        label = label || 'Suspended';
        break;

      // Availability Status
      case 'AVAILABLE':
        resolvedVariant = 'success';
        label = label || 'Online / Available';
        break;
      case 'BUSY':
        resolvedVariant = 'info';
        label = label || 'On Ride (Busy)';
        break;
      case 'OFFLINE':
        resolvedVariant = 'neutral';
        label = label || 'Offline';
        break;

      // Roles
      case 'ADMIN':
        resolvedVariant = 'accent';
        label = label || 'Admin';
        break;
      case 'DRIVER':
        resolvedVariant = 'info';
        label = label || 'Driver';
        break;
      case 'PASSENGER':
        resolvedVariant = 'neutral';
        label = label || 'Passenger';
        break;
      default:
        label = label || status;
    }
  }

  const variantStyles = {
    neutral: 'bg-muted text-body border-line',
    success: 'bg-success-surface text-success-foreground border-success-line',
    warning: 'bg-warning-surface text-warning-foreground border-warning-line',
    danger: 'bg-danger-surface text-danger-foreground border-danger-line',
    info: 'bg-info-surface text-info-foreground border-info-line',
    accent: 'bg-electric-500/15 text-brand font-semibold border-electric-500/40',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 tracking-tight',
    md: 'text-xs px-2.5 py-1 font-medium',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${variantStyles[resolvedVariant]} ${sizeStyles[size]} ${className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          resolvedVariant === 'success'
            ? 'bg-success-foreground'
            : resolvedVariant === 'warning'
            ? 'bg-warning-foreground'
            : resolvedVariant === 'danger'
            ? 'bg-danger-foreground'
            : resolvedVariant === 'accent'
            ? 'bg-brand'
            : resolvedVariant === 'info'
            ? 'bg-info-foreground'
            : 'bg-muted-foreground'
        }`}
      />
      {label}
    </span>
  );
};
