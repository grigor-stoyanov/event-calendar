import { Routes } from '@angular/router';
import { Home } from './features/events/pages/home/home';
import { Calendar } from './features/events/components/calendar/calendar';
import { EventList } from './features/events/components/event-list/event-list';
import { EventForm } from './features/events/components/event-form/event-form';
import { UserProfile } from './features/users/components/user-profile/user-profile';
import { UserList } from './features/users/components/user-list/user-list';
import { EventTabs } from './features/events/components/event-tabs/event-tabs';
import { isUserAuthenticated } from './core/guard/auth.guard';

export const routes: Routes = [
    {
        path: 'auth',
        loadComponent: () => import('./features/auth/pages/auth/auth').then(m => m.Auth),
        children: [
            { path: 'login', loadComponent: () => import('./features/auth/components/login/login').then(m => m.Login) },
            { path: 'register', loadComponent:() => import('./features/auth/components/register/register').then(m=>m.Register)},
            { path: '', redirectTo: 'login', pathMatch: 'full' }
        ],
    },
    {
        path:'',
        component:Home,
        canActivate:[isUserAuthenticated],
        children: [
            {path:'calendar',component:Calendar},
            {path:'events',component:EventTabs},
            {path:'create-event',component:EventForm},
            {path:'users',component:UserList},
            {path:'profile',component:UserProfile}
        ]
    },
];