import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Plant } from '../../models/plant.model';

@Component({
  selector: 'app-add-plant',
  templateUrl: './add-plant.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class AddPlantComponent implements OnInit {
  private fb = inject(FormBuilder);

  plantToEdit = input<Plant | null>(null);
  save = output<Omit<Plant, 'id' | 'waterLog' | 'fertilizerLog'>>();
  cancel = output<void>();

  isEditMode = computed(() => !!this.plantToEdit());
  plantForm!: FormGroup;
  imagePreview = signal<string | null>(null);

  ngOnInit(): void {
    this.plantForm = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required],
      nextWatering: ['', Validators.required],
      nextFertilizing: ['', Validators.required],
      imageUrl: ['', Validators.required],
    });

    const plant = this.plantToEdit();
    if (plant) {
      this.plantForm.patchValue(plant);
      this.imagePreview.set(plant.imageUrl);
    }
  }

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const resultString = reader.result as string;
        this.imagePreview.set(resultString);
        this.plantForm.patchValue({ imageUrl: resultString });
        this.plantForm.get('imageUrl')?.markAsDirty();
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (this.plantForm.invalid) {
      this.plantForm.markAllAsTouched();
      return;
    }
    this.save.emit(this.plantForm.value);
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
