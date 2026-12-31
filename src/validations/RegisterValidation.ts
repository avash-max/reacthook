
import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from "class-validator";

@ValidatorConstraint({ name: "passwordMatch", async: false })
class PasswordMatch implements ValidatorConstraintInterface {
  validate(value: string, args: ValidationArguments) {
    const object = args.object as RegisterValidation;
    return value === object.password;
  }

  defaultMessage() {
    return "Passwords do not match";
  }
}

export class RegisterValidation {
  @IsNotEmpty({ message: "Full name is required" })
  name!: string;

  @IsNotEmpty({ message: "Email is required" })
  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;

  @IsNotEmpty({ message: "Password is required" })
  @MinLength(6, {
    message: "Password must be at least 6 characters",
  })
  password!: string;

  @IsNotEmpty({ message: "Confirm your password" })
  @Validate(PasswordMatch)
  confirmPassword!: string;
}
