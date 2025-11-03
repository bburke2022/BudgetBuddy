import React from 'react';

const Select = ({ 
  label, 
  value, 
  onChange, 
  options = [],
  required = false,
  error,
  className = '',
  placeholder = 'Select an option',
  ...props 
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={onChange}
        required={required}
        className={`
          w-full px-4 py-2 border rounded-lg outline-none transition-all appearance-none bg-white
          ${error 
            ? 'border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent' 
            : 'border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent'
          }
        `}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Select;
