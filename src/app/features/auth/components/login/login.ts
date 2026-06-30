import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { MessageService } from '../../../../shared/services/message.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  fb = inject(FormBuilder);
  auth = inject(AuthService);
  router = inject(Router)
  form = this.fb.group({
    username: [''],
    password: ['']
  })
  messagesService = inject(MessageService)
  async onLogin() {
    try {
      const { username, password } = this.form.value;

      if (!username || !password) {
        this.messagesService.showMessage(
          "Enter an email and password",
          "error"
        )
      } else {
        const res = await this.auth.login(username, password);
        this.router.navigate(['/']);
        console.log(res);
      }
    }
    catch (error) {
      console.error(error);
      this.messagesService.showMessage(
        "Login failed",
        "error"
      )
    }
  }
}
