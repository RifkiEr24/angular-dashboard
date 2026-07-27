import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Contact } from '../contact.model';
import { ContactCardComponent } from '../contact-card/contact-card';

@Component({
  selector: 'app-contact-list',
  imports: [ContactCardComponent],
  templateUrl: './contact-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactListComponent {
  @Input() contacts: Contact[] = [];
  @Output() delete = new EventEmitter<number>();
  @Output() toggleFavorite = new EventEmitter<number>();
}
