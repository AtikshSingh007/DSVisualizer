import { useState, useEffect } from 'react';

export default function InputPanel({ inputFields, values, onChange }) {
  const handleChange = (name, rawValue, type) => {
    let parsed = rawValue;

    if (type === 'number') {
      parsed = parseInt(rawValue, 10);
      if (isNaN(parsed)) parsed = 0;
    } else if (type === 'array') {
      try {
        parsed = JSON.parse(rawValue);
        if (!Array.isArray(parsed)) parsed = [];
      } catch {
        // Keep raw string while typing
        parsed = rawValue;
      }
    }

    onChange({ ...values, [name]: parsed });
  };

  const displayValue = (val, type) => {
    if (type === 'array') {
      return typeof val === 'string' ? val : JSON.stringify(val);
    }
    return String(val ?? '');
  };

  return (
    <div className="input-panel">
      <div className="panel-header">
        <h3><span className="icon">⚙️</span> Input Variables</h3>
      </div>
      <div className="input-fields">
        {inputFields.length === 0 && (
          <div className="empty-state" style={{ padding: '1.5rem 0' }}>
            <span className="empty-icon">📋</span>
            <p>Select a problem or add inputs to your custom code</p>
          </div>
        )}

        {inputFields.map((field) => (
          <div className="input-group" key={field.name}>
            <label htmlFor={`input-${field.name}`}>{field.label}</label>
            {field.type === 'string' ? (
              <input
                id={`input-${field.name}`}
                type="text"
                value={displayValue(values[field.name], field.type)}
                onChange={(e) => handleChange(field.name, e.target.value, field.type)}
                placeholder={field.description || ''}
              />
            ) : field.type === 'array' ? (
              <textarea
                id={`input-${field.name}`}
                value={displayValue(values[field.name], field.type)}
                onChange={(e) => handleChange(field.name, e.target.value, field.type)}
                placeholder="e.g. [1, 2, 3] or [[1,2],[3,4]]"
                rows={2}
              />
            ) : (
              <input
                id={`input-${field.name}`}
                type="number"
                value={displayValue(values[field.name], field.type)}
                onChange={(e) => handleChange(field.name, e.target.value, field.type)}
                placeholder={field.description || ''}
              />
            )}
            {field.description && (
              <span className="input-hint">{field.description}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
