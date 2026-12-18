import { useState } from "react";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import "../../styles/auth.css";

type AuthMode = "login" | "register";

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("login");

  return (
    <div className="authWrapper">
      <div className="tabs" role="tablist" aria-label="Authentication mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "login"}
          disabled={mode === "login"}
          className={`tab ${mode === "login" ? "tabActive" : "tabIsNotActive"}`}
          onClick={() => setMode("login")}
        >
          Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "register"}
          disabled={mode === "register"}
          className={`tab ${mode === "register" ? "tabActive" : "tabIsNotActive"}`}
          onClick={() => setMode("register")}
        >
          Register
        </button>
      </div>

      {mode === "login" ? (
        <LoginForm key="login" />
      ) : (
        <RegisterForm key="register" />
      )}
    </div>
  );
}
