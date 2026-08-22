import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { SeoService } from '../../core/seo.service';
import { ContactService } from '../../core/contact.service';
 
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit {
  submitting = false;
  statusMessage = '';
  isSuccess = false;
 
  availableServices = ['Laundry', 'Dishes', 'Window cleaning', 'Organizing', 'Wall spot-cleaning'];
 
  form!: ReturnType<FormBuilder['group']>;
 
  constructor(private fb: FormBuilder, private seo: SeoService, private contactService: ContactService) {
    this.form = this.fb.group({
      cleaningType: ['', Validators.required],
      cleaningArea: ['', Validators.required],
      squareFootage: [null as number | null],
      rooms: [null as number | null],
      bathrooms: [null as number | null],
      description: [''],
      services: this.fb.array(this.availableServices.map(() => false)),
      preferredDate: ['', Validators.required],
      timeFrom: ['', Validators.required],
      timeTo: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      hasPets: [false],
      specialInstructions: [''],
      // Honeypot: left blank by real visitors, filled in by most bots.
      website: ['']
    });
  }
 
  ngOnInit(): void {
    this.seo.update({
      title: 'Get a Free House Cleaning Quote',
      description:
        'Request a free house cleaning quote from V&A Pro Cleaning, serving Durham, Raleigh, Chapel Hill and the Triangle. Fast response, no obligation.',
      path: '/contact'
    });
  }
 
  get cleaningArea(): string | null {
    return this.form.get('cleaningArea')?.value ?? null;
  }
 
  onSubmit(): void {
    if (this.form.get('website')?.value) {
      // Honeypot tripped: silently pretend it worked.
      this.isSuccess = true;
      this.statusMessage = 'Your request has been sent successfully!';
      this.form.reset();
      return;
    }
 
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.statusMessage = 'Please fill in the required fields above.';
      this.isSuccess = false;
      return;
    }
 
    this.submitting = true;
    this.statusMessage = '';
 
    const raw = this.form.value;
    const selectedServices = this.availableServices.filter((_, i) => (raw.services as boolean[])[i]);
 
    this.contactService
      .submit({
        cleaningType: raw.cleaningType!,
        cleaningArea: raw.cleaningArea!,
        squareFootage: raw.squareFootage ?? null,
        rooms: raw.rooms ?? null,
        bathrooms: raw.bathrooms ?? null,
        description: raw.description ?? '',
        services: selectedServices,
        preferredDate: raw.preferredDate ?? null,
        timeFrom: raw.timeFrom ?? '',
        timeTo: raw.timeTo ?? '',
        email: raw.email!,
        phone: raw.phone!,
        hasPets: !!raw.hasPets,
        specialInstructions: raw.specialInstructions ?? ''
      })
      .subscribe({
        next: (res) => {
          this.submitting = false;
          this.isSuccess = res.success;
          this.statusMessage = res.message;
          if (res.success) {
            this.form.reset();
          }
        },
        error: (err: HttpErrorResponse) => {
          this.submitting = false;
          this.isSuccess = false;
 
          // The backend sends back a specific reason (e.g. "Please provide a
          // preferred date and time range.") on 400 responses. Show that to
          // the customer instead of a generic message, so they can actually
          // fix the problem instead of giving up and calling.
          const backendMessage = err?.error?.message as string | undefined;
 
          if (backendMessage) {
            this.statusMessage = backendMessage;
          } else {
            // Only a genuine network/server failure (no response body at
            // all) falls back to this.
            this.statusMessage = 'Something went wrong sending your request. Please call us instead at (984) 219-9852.';
          }
        }
      });
  }
}