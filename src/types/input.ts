export type InputProps = {
  type?: 'text' | 'password' | 'number';
  value: string;
  onChange: (value: string) => void;
  clearable?: boolean;
  placeholder?: string;
};
