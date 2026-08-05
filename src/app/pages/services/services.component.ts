import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent implements OnInit {
  services = [
    {
      name: 'Standard cleaning',
      desc: 'Our most popular plan for regular upkeep. Dusting, vacuuming, mopping, kitchen and bathroom wipe-downs, and tidying every room.',
      includes: ['All living areas & bedrooms', 'Kitchen counters & surfaces', 'Bathrooms sanitized', 'Floors vacuumed & mopped']
    },
    {
      name: 'Deep cleaning',
      desc: 'A thorough, top-to-bottom clean that reaches the spots regular cleanings skip \u2014 baseboards, grout, vents, and behind furniture.',
      includes: ['Baseboards & window sills', 'Grout & tile detailing', 'Interior cabinet fronts', 'Light fixtures & vents']
    },
    {
      name: 'Move-in / move-out cleaning',
      desc: 'A completely spotless reset for your old place or a fresh start in your new one, inside every cabinet and closet.',
      includes: ['Inside all cabinets & closets', 'Full appliance detail', 'Wall spot-cleaning', 'Move-ready floors']
    },
    {
      name: 'Fridge & oven detail',
      desc: 'The appliances everyone dreads. We break down grease and grime inside and out so they look brand new.',
      includes: ['Interior fridge shelves', 'Oven interior degrease', 'Exterior polish', 'Drip pans & racks']
    },
    {
      name: 'Custom cleaning plans',
      desc: 'Weekly, biweekly, monthly, or a one-time visit \u2014 tailored around your household, pets, and priorities.',
      includes: ['Flexible frequency', 'Pet-friendly products', 'Special requests welcome', 'Consistent cleaning team']
    }
  ];

  serviceAreas = ['Durham', 'Raleigh', 'Chapel Hill', 'Cary', 'Morrisville', 'Hillsborough'];
  extendedAreas = [
    'Apex', 'Garner', 'Wake Forest', 'Knightdale', 'Rolesville', 'Wendell',
    'Zebulon', 'Clayton', 'Bahama', 'Rougemont', 'Stem', 'Timberlake', 'Butner',
    'Roxboro', 'Oxford'
  ];

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'House Cleaning Services | Deep, Move-Out & Custom Plans',
      description:
        'From standard upkeep to deep cleaning, move-out resets, and custom plans \u2014 explore V&A Pro Cleaning\u2019s house cleaning services across Durham, Raleigh, and Chapel Hill.',
      path: '/services',
      image: '/images/services-hero.jpg',
      keywords: 'deep cleaning Durham, move out cleaning Raleigh, custom cleaning plan Chapel Hill, house cleaning Apex NC, house cleaning Garner NC, house cleaning Wake Forest NC, house cleaning Roxboro NC, house cleaning Oxford NC'
    });

    this.seo.setJsonLd('ld-services', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: this.services.map((s, i) => ({
        '@type': 'Service',
        position: i + 1,
        name: s.name,
        description: s.desc,
        areaServed: [...this.serviceAreas, ...this.extendedAreas].map((a) => `${a}, NC`),
        provider: { '@type': 'LocalBusiness', name: 'V&A Pro Cleaning LLC' }
      }))
    });
  }
}
