import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useState } from "react";
import { useRegister } from "./useMutateAuth";
import { useNavigate } from "react-router";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Input } from "@/components/ui/input";

function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const register = useRegister();

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleRegisterUser();
    }
  };

  const handleRegisterUser = () => {
    if (!password || !email) {
      // Todo: add validation logic
      console.warn("Error: missing email or password when registering user.");
      return;
    }
    register.mutate(
      { email, password, firstName, lastName },
      {
        onSuccess: () => navigate(`/projects`),
      },
    );
  };

  return (
    <>
      <h1>Regiester new user page</h1>
      <>
        <div>
          <Input
            className="max-w-xs"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <Input
            className="max-w-xs"
            placeholder="Enter first name"
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div>
          <Input
            className="max-w-xs"
            placeholder="Enter last name"
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
        <div>
          <InputGroup className="mx-auto max-w-xs">
            <InputGroupInput
              placeholder="Enter new password"
              type={showPassword ? "text" : "password"}
              onKeyDown={handleKeyDown}
              onChange={(e) => setPassword(e.target.value)}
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
        </div>
        <div className="mt-4">
          <div className="mx-auto flex max-w-xs justify-end">
            <Button variant="outline" onClick={handleRegisterUser}>
              Register
            </Button>
          </div>
        </div>
      </>
    </>
  );
}
export default RegisterPage;
