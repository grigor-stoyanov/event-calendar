import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  formData = {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'User'
  }
  auth = inject(AuthService);
  router = inject(Router);
  async onRegister() {
    const { email, password, confirmPassword, username, role } = this.formData
    if (password !== confirmPassword) {
      return
    }
    try {
      const resp = await this.auth.register(email, password, username, role)
      console.log(resp);
      this.router.navigate(['/']);
    } catch (error) {
      console.log(error)
    }
  }
}
