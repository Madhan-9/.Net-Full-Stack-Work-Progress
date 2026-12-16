import { Component } from '@angular/core';
import { Routes, CanActivateFn } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Cart } from './pages/cart/cart';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
import { Unauthorized } from './components/unauthorized/unauthorized';
import { userAuthGuard } from './guards/user-auth-guard';
import { NotFound } from './components/not-found/not-found';
import { Profile } from './pages/profile/profile';
import { Settings } from './pages/profile/settings/settings';
import { Privacy } from './pages/profile/privacy/privacy';
import { Themes } from './pages/profile/themes/themes';

export const routes: Routes = [
{path:"",redirectTo:"login",pathMatch:'full'},
{path:"",component:Register},
{path:"login",component:Login},
{
  path:"dashboard",
  canActivate:[userAuthGuard],
  data:{ role: ["admin"]},
  component:Dashboard},
{path:"product/:id",component:Products},
{path:"cart",component:Cart},
{path:"about",component:About},

{path:"contact",
  canActivate:[userAuthGuard],
  data:{role:["user"]},
  component:Contact},
{ path:"unauthorized",component: Unauthorized },
{ path:"**",component: NotFound },
{
   path: "profile",children: [
  { path:"settings",component:Settings },
  { path:"privacy",component:Privacy },
  { path:"Themes",component:Themes },
],component:Profile
},
];
