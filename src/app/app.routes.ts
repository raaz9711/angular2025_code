import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from './auth/auth-guard';
import { IdkComponent } from './idk/idk.component';
import { EditFormComponent } from './edit-form/edit-form.component';
import { PendingChangesGuard } from './auth/pending-auth-guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'idk', component: IdkComponent},
  { path: 'edit-form', component: EditFormComponent, canDeactivate:[PendingChangesGuard]},
  { path: '', redirectTo: '/login', pathMatch: 'full' },

];
