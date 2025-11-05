import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
// import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  form!: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    // private toastr: ToastrService
  ) {}

  ngOnInit() {
    console.log("hi login")
    this.form = this.fb.group({
      username: ['emilys', Validators.required],
      password: ['emilyspass', Validators.required],
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    const { username, password } = this.form.value;
    this.auth.login(username, password).subscribe({
      next: (res) => {
        this.loading = false;
        console.log("login res", res);
        localStorage.setItem('token', res.accessToken);
        console.log("res.accessToken", res.accessToken);
        
        // this.toastr.success('Login successful');
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        this.loading = false;
        console.error(err);
        // this.toastr.error('Login failed — check credentials');
      },
    });
  }
}
