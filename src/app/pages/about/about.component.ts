import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit {
  values = [
    { title: 'Trained & background-checked', desc: 'Every cleaner on our team is vetted, trained on our checklist, and insured.' },
    { title: 'Same checklist, every visit', desc: 'No shortcuts. We follow a consistent room-by-room process so nothing gets missed.' },
    { title: 'Real people, real accountability', desc: 'A small, local team means you can always reach a real person who knows your home.' },
    { title: 'Eco-conscious products', desc: 'We use effective, low-fume products that are safer for kids and pets.' }
  ];

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'About V&A Pro Cleaning | Local, Family-Run Cleaning Team',
      description:
        'Meet the team behind V&A Pro Cleaning, a family-run house cleaning company serving Durham, Raleigh, and Chapel Hill with a 5.0 Google rating.',
      path: '/about',
      image: '/images/about-hero-bg.jpg'
    });
  }
}
