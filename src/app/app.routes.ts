import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { HomeComponent } from './components/home/home.component';
import { ForgetPasswordComponent } from './components/forget-password/forget-password';
import { HowItWorks } from './components/how-it-works/how-it-works';
import { MainLayout } from './components/layouts/main-layout/main-layout';
import { Features } from './components/components/features/features';
import { About } from './components/components/about/about';
import { Contact } from './components/components/contact/contact';
import { ConfirmImageComponent } from './confirm-image/confirm-image';
import { Result } from './result/result';
import { ProfileComponent } from './components/profile/profile';


export const routes: Routes = [

  // default route
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // 🔐 auth routes (بدون Navbar)
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'forget-password', component: ForgetPasswordComponent },

  // 🌍 main routes (فيها Navbar)
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'how-it-works', component: HowItWorks },
      {path:'features',component:Features},
      {path:'about',component:About},
      {path:'contact',component:Contact},
      { path: 'confirm', component: ConfirmImageComponent },
      { path: 'result', component: Result},
      {path:'profile',component:ProfileComponent}

    ]
  }
];
