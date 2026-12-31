import { Transform } from "class-transformer";

import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  Validate,
  ValidatorConstraint,
} from "class-validator";

import type {
  ValidationArguments,
  ValidatorConstraintInterface,
} from "class-validator";

// Checks whether the password and confirm password match.
@ValidatorConstraint({
  name: "passwordsMatch",
  async: false,
})
class PasswordsMatchConstraint
  implements ValidatorConstraintInterface
{
  validate(
    value: unknown,
    args: ValidationArguments
  ): boolean {
    // Let IsNotEmpty handle an empty confirm-password field.
    if (value === "" || value === undefined || value === null) {
      return true;
    }

    const form = args.object as { password: string };

    return value === form.password;
  }

  defaultMessage(): string {
    return "Passwords do not match";
  }
}

// Login validation
export class LoginForm {
  @Transform(({ value }) =>
    typeof value === "string" ? value.trim() : value
  )
  @IsEmail({}, {
    message: "Enter a valid email address",
  })
  email!: string;

  @IsNotEmpty({
    message: "Password is required",
  })
  @MinLength(6, {
    message: "Password must contain at least 6 characters",
  })
  password!: string;
}

// Registration validation
export class RegisterForm {
  @Transform(({ value }) =>
    typeof value === "string" ? value.trim() : value
  )
  @IsNotEmpty({
    message: "Full name is required",
  })
  name!: string;

  @Transform(({ value }) =>
    typeof value === "string" ? value.trim() : value
  )
  @IsEmail({}, {
    message: "Enter a valid email address",
  })
  email!: string;

  @IsNotEmpty({
    message: "Password is required",
  })
  @MinLength(6, {
    message: "Password must contain at least 6 characters",
  })
  password!: string;

  @IsNotEmpty({
    message: "Please confirm your password",
  })
  @Validate(PasswordsMatchConstraint)
  confirmPassword!: string;
}

// Forgot-password validation
export class ForgotPasswordForm {
  @Transform(({ value }) =>
    typeof value === "string" ? value.trim() : value
  )
  @IsEmail({}, {
    message: "Enter a valid email address",
  })
  email!: string;
}