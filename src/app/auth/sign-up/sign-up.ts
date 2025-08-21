import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-sign-up',
  standalone: false,
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {
    SignUpForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.SignUpForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.SignUpForm.valid) {
      console.log(this.SignUpForm.value);
      
    }
  }
}
