import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { ContactComponent } from './pages/contact/contact.component';
import { PrivacyComponent } from './pages/privacy/privacy.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'V&A Pro Cleaning | House Cleaning in Durham, Raleigh & Chapel Hill' },
  { path: 'about', component: AboutComponent, title: 'About Us | V&A Pro Cleaning' },
  { path: 'services', component: ServicesComponent, title: 'Cleaning Services | V&A Pro Cleaning' },
  { path: 'contact', component: ContactComponent, title: 'Get a Free Quote | V&A Pro Cleaning' },
  { path: 'privacy', component: PrivacyComponent, title: 'Privacy Policy | V&A Pro Cleaning' },
  { path: '**', component: NotFoundComponent, title: 'Page Not Found | V&A Pro Cleaning' }
];
