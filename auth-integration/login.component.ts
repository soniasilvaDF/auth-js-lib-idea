import { AfterViewInit, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ConfigService } from '../services/config.service';
import { AuthClient, loginTemplate, mountLoginForm } from '../../../libs/auth/index.js';
import { DfButtonComponent, DfIconComponent, DfInputPasswordComponent, DfInputTextComponent, DfLinkButtonComponent, DfIllustrationComponent } from '@doutorfinancas/ui';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  imports: [
    CommonModule,
    DfIconComponent,
    DfLinkButtonComponent,
    DfButtonComponent,
    DfInputPasswordComponent,
    DfInputTextComponent,
    RouterOutlet,
    DfIllustrationComponent
],
  styleUrls: ['login.component.scss'],
})
export class LoginComponent implements AfterViewInit {
  @ViewChild('authLoginRoot', { static: true })
  private authLoginRoot!: ElementRef<HTMLDivElement>;

  private authService = inject(AuthService);
  private configService = inject(ConfigService);
  private router = inject(Router);

  ngAfterViewInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/']);
      return;
    }

    this.authLoginRoot.nativeElement.innerHTML = loginTemplate;

    const endpointLogin = this.configService.getConfig('endpointLogin') || '';
    const authClient = new AuthClient({ loginEndpoint: endpointLogin });

    mountLoginForm({ authClient: authClient });
  }
}
