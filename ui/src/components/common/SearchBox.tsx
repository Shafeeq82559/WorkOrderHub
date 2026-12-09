import { InputText } from 'primereact/inputtext';
import React from 'react';

interface Props {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

const SearchBox: React.FC<Props> = ({ value, placeholder = 'Search', onChange }) => (
  <span className="p-input-icon-left woh-search">
    <i className="pi pi-search" />
    <InputText value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
  </span>
);

export default SearchBox;
