import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { Contact } from '../contact.model';
import { FormatPhonePipe } from '../format-phone-pipe';
import { HighlightFavoriteDirective } from '../highlight-favorite-directive';

@Component({
  selector: 'app-contact-card',
  imports: [CommonModule, ButtonComponent, FormatPhonePipe, HighlightFavoriteDirective],
  templateUrl: './contact-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactCardComponent {
  @Input() contact!: Contact;
  @Output() onDelete = new EventEmitter<number>();
  @Output() onToggleFavorite = new EventEmitter<number>();
}
