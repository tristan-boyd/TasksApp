import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

type PasswordInputProps = {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
};

function PasswordInput({
  value,
  onChange,
  onKeyDown,
  placeholder = "Enter password",
  className,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <InputGroup className={cn("mx-auto max-w-xs", className)}>
      <InputGroupInput
        placeholder={placeholder}
        type={showPassword ? "text" : "password"}
        value={value}
        onKeyDown={onKeyDown}
        onChange={onChange}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          title={showPassword ? "Hide password" : "Show password"}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? (
            <>
              <EyeOffIcon />
              <span className="sr-only">Hide password</span>
            </>
          ) : (
            <>
              <EyeIcon /> <span className="sr-only">Show password</span>
            </>
          )}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}

export { PasswordInput };
