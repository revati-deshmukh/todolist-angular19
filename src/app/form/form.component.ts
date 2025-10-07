import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss',
})
export class FormComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      fullName: [''],
      email: [''],
      password: [''],
      age: [null],
      gender: ['male'],
      newsletter: [false],
      hobbies: this.fb.group({
        reading: [false],
        sports: [false],
        music: [false],
      }),
      country: [''],
      dob: [''],
      comments: [''],
    });
  }

  onSubmit() {
    console.log(this.form.value);
    alert('Form Submitted! Check console for details.');
  }
}
