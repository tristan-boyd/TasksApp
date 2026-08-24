import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { useState } from "react";
import { useLogin } from "./useMutateAuth";
import { useNavigate } from "react-router";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useLogin();

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleLogin();
    }
  };

  const handleLogin = () => {
    if (!password || !email) {
      // Todo: add validation logic
      console.warn("Error: missing email or password when logging in.");
      return;
    }
    login.mutate(
      { email, password },
      {
        onSuccess: () => navigate(`/projects`),
      },
    );
  };

  return (
    <>
      <h1>Login page</h1>
      <>
        <InputGroup className="max-w-xs">
          <InputGroupInput
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <InputGroupInput
            placeholder="Enter new password"
            onKeyDown={handleKeyDown}
            onChange={(e) => setPassword(e.target.value)}
          />
        </InputGroup>
        <div>
          <Button variant="outline" onClick={handleLogin}>
            Login
          </Button>
        </div>
      </>
    </>
  );
}
export default LoginPage;
