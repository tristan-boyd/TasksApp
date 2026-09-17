import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useLogin } from "./useMutateAuth";
import { useNavigate } from "react-router";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "./PasswordInput";
import LoadingOverlay from "@/components/LoadingOverlay";

const LOADING_OVERLAY_DELAY_MS = 500;

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showLoadingOverlay, setShowLoadingOverlay] = useState(false);
  const login = useLogin();

  useEffect(() => {
    if (!login.isPending) {
      setShowLoadingOverlay(false);
      return;
    }
    const timeout = setTimeout(
      () => setShowLoadingOverlay(true),
      LOADING_OVERLAY_DELAY_MS,
    );
    return () => clearTimeout(timeout);
  }, [login.isPending]);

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
      {showLoadingOverlay && (
        <LoadingOverlay
          message={
            "The backend and database might need to warm up. \n This can take up to a minute."
          }
        />
      )}
      <h1>Login page</h1>
      <>
        <div>
          <Input
            className="max-w-xs"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <PasswordInput
            placeholder="Enter password"
            value={password}
            onKeyDown={handleKeyDown}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="mt-4">
          <div className="mx-auto flex max-w-xs justify-end">
            <Button variant="outline" onClick={handleLogin}>
              Login
            </Button>
          </div>
        </div>
      </>
    </>
  );
}
export default LoginPage;
