import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '@api/auth/auth.service';
import { UserProfile, UserService } from '@api/user.service';
import { HelperService } from '@core/services/helper.service';
import { Contact } from './contact.model';
import { ContactListComponent } from './contact-list/contact-list';

@Component({
  selector: 'app-dashboard',
  imports: [ReactiveFormsModule, ContactListComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly userService = inject(UserService);
  private readonly fb = inject(FormBuilder);
  private readonly helper = inject(HelperService);

  userName = signal('');
  contacts = signal<Contact[]>([]);
  submitted = false;
  nextId = 1;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
    favorite: [false],
  });

  get name() {
    return this.form.controls.name;
  }

  get email() {
    return this.form.controls.email;
  }

  get phone() {
    return this.form.controls.phone;
  }

  ngOnInit() {
    this.loadUser();
  }

  async loadUser() {
    try {
      const res = await this.userService.get_user();
      const user: UserProfile = res?.data ?? {};
      this.userName.set(user.peopleName ?? user.name ?? user.username ?? '');
    } catch {
      this.userName.set('');
    }
  }

  addContact() {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const contact: Contact = {
      id: this.nextId++,
      name: value.name,
      email: value.email,
      phone: value.phone,
      favorite: value.favorite,
      createdAt: new Date(),
    };

    this.contacts.update((list) => [...list, contact]);
    this.form.reset();
    this.submitted = false;
  }

  async removeContact(id: number) {
    const ok = await this.helper.confirmationAlert({
      type: 'delete',
      title: 'Hapus kontak',
      message: 'Yakin ingin menghapus kontak ini?',
      button: 'Hapus',
    });

    if (!ok) {
      return;
    }

    this.contacts.update((list) => list.filter((c) => c.id !== id));
  }

  toggleFavorite(id: number) {
    this.contacts.update((list) =>
      list.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c))
    );
  }

  logout() {
    this.auth.logout();
  }
}
