import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

// 1. Name Validator
export function nameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) return null;

    const valid = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(value.trim());

    return valid ? null : { invalidName: true };
  };
}

// 2. Email Domain Validator
export function emailDomainValidator(
  allowedDomains: string[]
): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) return null;

    const domain = value.split('@')[1]?.toLowerCase();

    return allowedDomains.includes(domain)
      ? null
      : { invalidDomain: true };
  };
}

// 3. Password Strength Validator
export function passwordStrengthValidator(): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    const value: string = control.value || '';

    const errors = {
      minLength: value.length >= 6,
      uppercase: /[A-Z]/.test(value),
      lowercase: /[a-z]/.test(value),
      number: /[0-9]/.test(value),
      specialCharacter: /[^A-Za-z0-9\s]/.test(value),
      noWhitespace: !/\s/.test(value)
    };

    return Object.values(errors).every(Boolean)
      ? null
      : { passwordStrength: errors };
  };
}

// 4. Confirm Password Validator
export function passwordMatchValidator(): ValidatorFn {

  return (group: AbstractControl): ValidationErrors | null => {

    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;

    if (!password || !confirmPassword) return null;

    return password === confirmPassword
      ? null
      : { passwordMismatch: true };
  };
}

// 5. Minimum Age Validator
export function minimumAgeValidator(minimumAge: number): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    if (!control.value) return null;

    const dob = new Date(control.value + 'T00:00:00');
    const today = new Date();

    if (isNaN(dob.getTime()) || dob > today) {
      return { invalidDate: true };
    }

    let age = today.getFullYear() - dob.getFullYear();

    const monthDifference = today.getMonth() - dob.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < dob.getDate())
    ) {
      age--;
    }

    return age >= minimumAge
      ? null
      : { minimumAge: true };
  };
}

// 6. Username Validator
export function usernameValidator(): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    const value = control.value;

    if (!value) return null;

    const valid = /^[A-Za-z][A-Za-z0-9_]*$/.test(value);

    return valid ? null : { invalidUsername: true };
  };
}
