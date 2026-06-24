import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Calendar } from './components/calendar/calendar';
import { EventList } from './components/event-list/event-list';
import { EventForm } from './components/event-form/event-form';
import { UserProfile } from './components/user-profile/user-profile';
import { UserList } from './components/user-list/user-list';

export const routes: Routes = [
    {
        path: 'auth',
        loadComponent: () => import('./pages/auth/auth').then(m => m.Auth),
        children: [
            { path: 'login', loadComponent: () => import('./components/login/login').then(m => m.Login) },
            { path: 'register', loadComponent:() => import('./components/register/register').then(m=>m.Register)},
            { path: '', redirectTo: 'login', pathMatch: 'full' }
        ],
    },
    {
        path:'',
        component:Home,
        children: [
            {path:'calendar',component:Calendar},
            {path:'events',component:EventList},
            {path:'create-event',component:EventForm},
            {path:'users',component:UserList},
            {path:'profile',component:UserProfile}
        ]
    },
];