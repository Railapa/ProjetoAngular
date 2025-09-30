// ARQUIVO COMPLETO E FINAL para: src/app/components/login/login.component.ts

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  // Adicionado "!" para corrigir erro de inicialização.
  loginForm!: FormGroup;

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      'usuario': new FormControl(null, Validators.required),
      'senha': new FormControl(null, Validators.required)
    });
  }

  // Adicionado "(event: Event)" para corrigir erro de compilação.
  // Adicionado "event.preventDefault()" para corrigir bug de navegação.
  fazerLogin(event: Event): void {
    event.preventDefault();

    if (this.loginForm.valid) {
      console.log('Formulário válido. Tentando navegar para /dashboard');
      this.router.navigate(['/dashboard']);
    } else {
      console.log('Formulário inválido.');
    }
  }
}