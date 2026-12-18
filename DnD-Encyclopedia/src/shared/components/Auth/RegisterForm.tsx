import { useForm } from "react-hook-form";
import {
  type RegisterFormFields,
  registerSchema,
} from "../../schemas/LoginSchemas";
import { zodResolver } from "@hookform/resolvers/zod";

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormFields>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormFields) => {
    console.log("Register:", data);
  };

  return (
    <section>
      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label htmlFor="register-name">Name</label>
          <input id="register-name" type="text" {...register("name")} />
          {errors.name && <p className="error">{errors.name.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="register-email">Email</label>
          <input id="register-email" type="email" {...register("email")} />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            {...register("password")}
          />
          {errors.password && (
            <p className="error">{errors.password.message}</p>
          )}
        </div>

        <button className="submitBtn" type="submit">
          Зареєструватися
        </button>
      </form>
    </section>
  );
}
