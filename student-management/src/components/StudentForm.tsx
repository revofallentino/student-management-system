import React from 'react';

interface StudentCardProps {
  name: string;
  nim: string;
  email: string;
  class: string;
  gpa: number;
  status: 'active' | 'graduated' | 'dropout';
  onEdit?: () => void;
  onDelete?: () => void;
}

export function StudentCard({
  name,
  nim,
  email,
  class: className,
  gpa,
  status,
  onEdit,
  onDelete
}: StudentCardProps) {

  const getStatusLabel = () => {
    switch (status) {
      case 'active':
        return 'Aktif';
      case 'graduated':
        return 'Lulus';
      case 'dropout':
        return 'Dropout';
      default:
        return '';
    }
  };

  return (
    <div className="student-card">
      <h2>{name}</h2>

      <p><b>NIM:</b> {nim}</p>
      <p><b>Email:</b> {email}</p>
      <p><b>Kelas:</b> {className}</p>
      <p><b>IPK:</b> {gpa.toFixed(2)}</p>
      <p><b>Status:</b> {getStatusLabel()}</p>

      <div className="actions">
        {onEdit && (
          <button onClick={onEdit}>
            Edit
          </button>
        )}

        {onDelete && (
          <button onClick={onDelete}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
}