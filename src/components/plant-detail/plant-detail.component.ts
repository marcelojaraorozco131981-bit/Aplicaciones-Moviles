
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Plant } from '../../models/plant.model';

@Component({
  selector: 'app-plant-detail',
  templateUrl: './plant-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlantDetailComponent {
  plant = input.required<Plant>();
  close = output<void>();

  onClose(): void {
    this.close.emit();
  }
}
