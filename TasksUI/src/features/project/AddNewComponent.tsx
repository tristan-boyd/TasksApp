import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Plus } from "lucide-react";
import { useState } from "react";

interface Props {
  addNewDisplayName: string;
  handleAddNew: (newName: string) => void;
  isOpen: boolean;
  setIsOpen: (newState: boolean) => void;
}

function AddNewComponent({
  addNewDisplayName,
  handleAddNew,
  isOpen,
  setIsOpen,
}: Props) {
  const [newName, setNewName] = useState("");

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleAddNew(newName);
    }
  };

  return (
    <>
      {isOpen ? (
        <>
          <InputGroup className="max-w-xs">
            <InputGroupInput
              placeholder="Enter project name"
              onKeyDown={handleKeyDown}
              onChange={(e) => setNewName(e.target.value)}
            />
          </InputGroup>
          <div>
            <Button variant="outline" onClick={() => handleAddNew(newName)}>
              Create {addNewDisplayName}
            </Button>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              X
            </Button>
          </div>
        </>
      ) : (
        <Button variant="outline" onClick={() => setIsOpen(true)}>
          <Plus data-icon="inline-start" />
          Add new {addNewDisplayName}
        </Button>
      )}
    </>
  );
}
export default AddNewComponent;
