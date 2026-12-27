import { Routes } from '@angular/router';
import {NotFoundPageComponent} from "./features/system-pages/pages/not-found-page/not-found-page.component";
import {canActivate, canActivateNOTGuest} from "./api/core/user/guards/auth.guard";
import {LoginPageComponent} from "./features/authid/pages/login-page/login-page.component";
import { MyProfilePageComponent } from './features/home/pages/users/my-profile-page/my-profile-page.component';


export const routes: Routes = [
  {
    path: 'login',
    component: LoginPageComponent,
  },
  {
    path: '',
    loadChildren: () => import('./features/home/home-page.routes').then((m) => m.HOME_PAGE_ROUTES),
    canActivate: [
      () =>
        canActivate({ public: false, roles: ['admin', 'manager', 'user'], redirectUrl: '/login' }),
    ],
  },
  {
    path: '**',
    component: NotFoundPageComponent,
  },
];
