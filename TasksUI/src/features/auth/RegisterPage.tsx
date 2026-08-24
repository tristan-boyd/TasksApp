import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { useState } from "react";
import { useRegister } from "./useMutateAuth";
import { useNavigate } from "react-router";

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
        <InputGroup className="max-w-xs">
          <InputGroupInput
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <InputGroupInput
            placeholder="Enter first name"
            onChange={(e) => setFirstName(e.target.value)}
          />
          <InputGroupInput
            placeholder="Enter last name"
            onChange={(e) => setLastName(e.target.value)}
          />
          <InputGroupInput
            placeholder="Enter new password"
            onKeyDown={handleKeyDown}
            onChange={(e) => setPassword(e.target.value)}
          />
        </InputGroup>
        <div>
          <Button variant="outline" onClick={handleRegisterUser}>
            Register
          </Button>
        </div>
      </>
    </>
  );
}
export default RegisterPage;
