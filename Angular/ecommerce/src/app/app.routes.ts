import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Cart } from './pages/cart/cart';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';

export const routes: Routes = [
{path:"",component:Register},
{path:"login",component:Login},
{path:"dashboard",component:Dashboard},
{path:"product/:id",component:Products},
{path:"cart",component:Cart},
{path:"about",component:About},
{path:"contact",component:Contact},

];
