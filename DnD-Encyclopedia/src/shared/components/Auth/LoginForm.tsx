import { useForm } from "react-hook-form";
import { type LoginFormFields, loginSchema } from "../../schemas/LoginSchemas";
import { zodResolver } from "@hookform/resolvers/zod";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormFields>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormFields) => {
    console.log("Login:", data);
  };

  return (
    <section>
      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input id="login-email" type="email" {...register("email")} />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            {...register("password")}
          />
          {errors.password && (
            <p className="error">{errors.password.message}</p>
          )}
        </div>

        <button className="submitBtn" type="submit">
          Увійти
        </button>
      </form>
    </section>
  );
}