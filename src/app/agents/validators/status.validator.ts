import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function customStatusValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valid = ['active', 'inactive'].includes(control.value);
    return valid ? null : { invalidStatus: true };
  };
}
