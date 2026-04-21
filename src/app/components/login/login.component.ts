import { Component, AfterViewInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements AfterViewInit {
  loginForm: FormGroup;
  showPassword = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngAfterViewInit(): void {
    const letters = document.querySelectorAll('.bekind .letter');

    letters.forEach(letter => {
      const bekind = document.querySelector('.bekind') as HTMLElement;
      if (!bekind) return;

      const bekindWidth = bekind.offsetWidth - 80;
      const bekindHeight = bekind.offsetHeight - 80;

      (letter as HTMLElement).style.cssText = `
        top: ${Math.random() * bekindHeight}px;
        left: ${Math.random() * bekindWidth}px;
        transform: rotate(${Math.random() * 360}deg) scale(0.5);
        position: absolute;
        transition: all 1.5s ease-in-out;
        opacity: 1;
      `;
    });

    setTimeout(() => {
      (document.getElementById('B') as HTMLElement)?.classList.add('final-B');
      (document.getElementById('E') as HTMLElement)?.classList.add('final-E');
      (document.getElementById('K') as HTMLElement)?.classList.add('final-K');
      (document.getElementById('I') as HTMLElement)?.classList.add('final-I');
      (document.getElementById('N') as HTMLElement)?.classList.add('final-N');
      (document.getElementById('D') as HTMLElement)?.classList.add('final-D');

      letters.forEach(letter => {
        (letter as HTMLElement).style.transform = 'rotate(0deg) scale(1)';
      });
    }, 1000);
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
    const passwordInput = document.querySelector('input[type="password"], input[type="text"]') as HTMLInputElement;
    if (passwordInput) {
      passwordInput.type = this.showPassword ? 'text' : 'password';
    }
  }

  onLogin(): void {
    if (this.loginForm.valid) {
      console.log('Login Data:', this.loginForm.value);

      // ⬅️⬅️ أهم إضافة (الذهاب إلى /home)
      this.router.navigate(['/home']);

    } else {
      console.log('Form is invalid');
    }
  }

  onForgotPassword(): void {
    console.log('Forgot password clicked');
  }

  onSignUp(): void {
    this.router.navigate(['/signup']);
  }
}
