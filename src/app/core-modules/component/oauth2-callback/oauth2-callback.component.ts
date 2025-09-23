import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../service/auth/auth.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-oauth2-callback',
  imports: [],
  template: `
      <div class="flex justify-center items-center h-screen text-gray-600 text-lg">
          Logging you in, please wait...
      </div>
  `,
  styles: ``
})
export class Oauth2CallbackComponent implements OnInit {
    constructor(
        private route: ActivatedRoute,
        private authService: AuthService,
        private router: Router,
        private messageService: MessageService
    ) {
    }

    ngOnInit(): void {
        const provider = this.route.snapshot.paramMap.get('provider');

        this.route.queryParams.subscribe(params => {
            const code = params['code'];
            if (code && provider) {
                this.authService.loginWithOAuth2(code, this.detectProviderFromUrl()).subscribe({
                    next: () => {
                        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Logged in with Google!' });
                        this.router.navigate(['/']);
                    },
                    error: () => {
                        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Google login failed!' });
                        this.router.navigate(['/login']);
                    }
                });
                console.log(code);
            } else {
                this.messageService.add({ severity: 'warn', summary: 'Warning', detail: 'No authorization code found!' });
                this.router.navigate(['/login']);
            }
        });
    }


    detectProviderFromUrl(): 'GOOGLE' | 'LINKEDIN' | 'GITHUB' {
        const cleanPath = this.router.url.split('?')[0].split('#')[0];

        const segments = cleanPath.split('/').filter(segment => segment.length > 0);

        const maybeProvider = segments[segments.length - 1].toUpperCase();
        console.log('Detected provider:', maybeProvider);

        if (maybeProvider === 'GOOGLE' || maybeProvider === 'LINKEDIN' || maybeProvider === 'GITHUB') {
            return maybeProvider as 'GOOGLE' | 'LINKEDIN' | 'GITHUB';
        }

        return 'GOOGLE';
    }

}
