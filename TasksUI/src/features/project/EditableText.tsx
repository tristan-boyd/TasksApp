import { useState } from "react";

type EditableTextProps = {
  value: string;
  onSave: (newValue: string) => void;
};

function EditableText({ value, onSave }: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  const startEditing = () => {
    setDraft(value);
    setIsEditing(true);
  };

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== value) onSave(trimmed);
    setIsEditing(false);
  };

  const cancel = () => {
    setDraft(value);
    setIsEditing(false);
  };

  return isEditing ? (
    <input
      autoFocus
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") commit();
        if (e.key === "Escape") cancel();
      }}
      onFocus={(e) => e.target.select()}
      className="w-full rounded-md bg-transparent px-1 -mx-1 text-inherit outline outline-1 outline-gray-300 [font:inherit] [letter-spacing:inherit]"
    />
  ) : (
    <span
      role="button"
      tabIndex={0}
      title="Click to edit"
      onClick={startEditing}
      onKeyDown={(e) => e.key === "Enter" && startEditing()}
      className="cursor-text rounded-md px-1 -mx-1 hover:bg-gray-100"
    >
      {value}
    </span>
  );
}
export default EditableText;
