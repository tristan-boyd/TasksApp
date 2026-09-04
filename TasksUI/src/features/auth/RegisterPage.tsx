import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRegister } from "./useMutateAuth";
import { useNavigate } from "react-router";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "./PasswordInput";

function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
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
          <PasswordInput
            placeholder="Enter new password"
            value={password}
            onKeyDown={handleKeyDown}
            onChange={(e) => setPassword(e.target.value)}
          />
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
