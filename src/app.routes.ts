import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Documentation } from './app/pages/documentation/documentation';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';
import { AuthGuard } from './app/core-modules/interceptor/guard/auth.guard';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { DashboardComponent } from './app/core-modules/component/dashboard/dashboard.component';
import { PatientComponent } from './app/core-modules/component/patient/patient.component';
import { Oauth2CallbackComponent } from './app/core-modules/component/oauth2-callback/oauth2-callback.component';
import { VoiceRecorderComponent } from './app/core-modules/component/voice-recorder/voice-recorder.component';

export const appRoutes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            { path: '', component: Dashboard },
            { path: 'uikit', loadChildren: () => import('./app/pages/uikit/uikit.routes') },
            { path: 'documentation', component: Documentation, canActivate: [AuthGuard] },
            { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') },
            { path: 'v1/dashboard', component: DashboardComponent },
            { path: 'v1/patient', component: PatientComponent },
            { path: 'oauth2/callback/:provider', component: Oauth2CallbackComponent     },
            { path: 'voice-recorder', component: VoiceRecorderComponent },
        ],
    },
    { path: 'landing', component: Landing },
    { path: 'notfound', component: Notfound },
    { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' }
];
