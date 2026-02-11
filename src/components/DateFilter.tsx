import React from 'react';

interface DateFilterProps {
  from: string;
  to: string;
  onChange: (from: string, to: string) => void;
}

export default function DateFilter({ from, to, onChange }: DateFilterProps) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <label>
        From: <input type="date" value={from} onChange={(e) => onChange(e.target.value, to)} />
      </label>
      <label>
        To: <input type="date" value={to} onChange={(e) => onChange(from, e.target.value)} />
      </label>
    </div>
  );
}
