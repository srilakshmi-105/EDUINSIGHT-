import { useState } from "react";
import { Input } from "@/components/ui/input";

interface EditableCellProps {
  value: string | number;
  type?: "text" | "number";
  onChange?: (value: string | number) => void;
  editable?: boolean;
}

const EditableCell = ({ value, type = "text", onChange, editable = true }: EditableCellProps) => {
  const [local, setLocal] = useState<string | number>(value);

  const commit = () => {
    if (onChange) onChange(local);
  };

  if (!editable) {
    return <span>{String(value)}</span>;
  }

  return (
    <Input
      value={String(local)}
      onChange={(e) => setLocal(type === "number" ? Number(e.target.value) : e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          (e.target as HTMLInputElement).blur();
        }
      }}
      type={type}
      className="max-w-[100px] md:max-w-[140px]"
    />
  );
};

export default EditableCell;
