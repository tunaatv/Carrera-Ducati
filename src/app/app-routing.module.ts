import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginScreenComponent } from './screens/login-screen/login-screen.component';
import { RegistroUsuariosScreenComponent } from './screens/registro-usuarios-screen/registro-usuarios-screen.component';

const routes: Routes = [
  {
    path: '',
    component: LoginScreenComponent,
    children:[
      {path:'', redirectTo:'login',pathMatch:'full'},
      {path:'login',component:LoginScreenComponent}
    ]
  },
  {
    path: 'registro',
    component: RegistroUsuariosScreenComponent,
    children:[
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
