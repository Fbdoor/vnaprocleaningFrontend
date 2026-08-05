import { AfterViewInit, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  services = [
    { name: 'Standard cleaning', desc: 'Regular upkeep that keeps every room looking fresh, dusted, and tidy.' },
    { name: 'Deep cleaning', desc: 'A thorough pass into baseboards, grout, and every hard-to-reach corner.' },
    { name: 'Move-in / move-out', desc: 'A spotless reset for the next chapter, whether you\u2019re arriving or leaving.' },
    { name: 'Fridge & oven detail', desc: 'The appliances everyone dreads. We handle them with care and elbow grease.' },
    { name: 'Custom plans', desc: 'Weekly, biweekly, or a one-time visit \u2014 built around your household.' }
  ];

  steps = [
    { title: 'Book your quote', desc: 'Tell us about your home in a two-minute form and pick a date that works.' },
    { title: 'We clean, top to bottom', desc: 'Our trained, insured team arrives on time and works through your checklist.' },
    { title: 'Come home and relax', desc: 'Walk into a spotless house and get your weekend back.' }
  ];

  testimonials = [
    { quote: 'They always leave my home spotless. Wonderful job and very friendly.', name: 'John J.' },
    { quote: 'I love supporting small businesses, and these ladies are great at what they do.', name: 'Linwood P.' },
    { quote: 'Veronica and Alejandra are trustworthy and leave my house looking new every time.', name: 'Robert G.' }
  ];

  serviceAreas = ['Durham', 'Raleigh', 'Chapel Hill', 'Cary', 'Morrisville', 'Hillsborough'];

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'House Cleaning in Durham, Raleigh & Chapel Hill, NC',
      description:
        'V&A Pro Cleaning provides trusted, detail-first house cleaning across Durham, Raleigh, Chapel Hill and the Triangle. Rated 5.0 on Google. Get a free quote today.',
      path: '/',
      keywords: 'house cleaning Durham NC, cleaning service Raleigh, maid service Chapel Hill, deep cleaning Triangle NC, house cleaning Cary NC, house cleaning Apex NC, house cleaning Wake Forest NC, house cleaning Morrisville NC, house cleaning Roxboro NC, house cleaning Oxford NC'
    });

    this.seo.setJsonLd('ld-localbusiness', {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: 'V&A Pro Cleaning LLC',
      image: 'https://www.vnaprocleaning.com/images/cleaning-bg.jpg',
      url: 'https://www.vnaprocleaning.com',
      telephone: '+1-984-219-9852',
      priceRange: '$$',
      areaServed: [
        'Durham, NC', 'Raleigh, NC', 'Chapel Hill, NC', 'Cary, NC', 'Morrisville, NC', 'Hillsborough, NC',
        'Apex, NC', 'Garner, NC', 'Wake Forest, NC', 'Knightdale, NC', 'Rolesville, NC', 'Wendell, NC',
        'Zebulon, NC', 'Clayton, NC', 'Bahama, NC', 'Rougemont, NC', 'Stem, NC', 'Timberlake, NC', 'Butner, NC',
        'Roxboro, NC', 'Oxford, NC'
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Durham',
        addressRegion: 'NC',
        addressCountry: 'US'
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5.0',
        reviewCount: '34'
      },
      sameAs: [
        'https://www.facebook.com/profile.php?id=61579181680889',
        'https://www.instagram.com/v_a_procleaning'
      ]
    });
  }
}
