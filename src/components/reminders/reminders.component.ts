import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { PlantService } from '../../services/plant.service';
import { Plant } from '../../models/plant.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface Reminder {
  plant: Plant;
  task: 'Riego' | 'Fertilización';
  date: string;
}

@Component({
  selector: 'app-reminders',
  templateUrl: './reminders.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class RemindersComponent implements OnInit {
  private plantService = inject(PlantService);
  private fb = inject(FormBuilder);
  plants = this.plantService.getPlants();

  isEditModalVisible = signal(false);
  editingReminder = signal<Reminder | null>(null);
  editForm!: FormGroup;

  isAddModalVisible = signal(false);
  addForm!: FormGroup;

  ngOnInit(): void {
    this.editForm = this.fb.group({
      date: ['', Validators.required],
    });

    this.addForm = this.fb.group({
      plantId: [null, Validators.required],
      task: ['', Validators.required],
      date: ['', Validators.required],
    });
  }

  reminders = computed(() => {
    const allReminders: Reminder[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    this.plants().forEach(plant => {
      if (plant.nextWatering && new Date(plant.nextWatering) >= today) {
        allReminders.push({ plant, task: 'Riego', date: plant.nextWatering });
      }
      if (plant.nextFertilizing && new Date(plant.nextFertilizing) >= today) {
        allReminders.push({ plant, task: 'Fertilización', date: plant.nextFertilizing });
      }
    });

    return allReminders.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  });

  openAddModal(): void {
    this.addForm.reset({ plantId: null, task: '' });
    this.isAddModalVisible.set(true);
  }

  closeAddModal(): void {
    this.isAddModalVisible.set(false);
  }

  saveNewReminder(): void {
    if (this.addForm.invalid) {
      this.addForm.markAllAsTouched();
      return;
    }

    const { plantId, task, date } = this.addForm.value;
    const plantToUpdate = this.plants().find(p => p.id === Number(plantId));

    if (!plantToUpdate) {
      console.error('Plant not found!');
      return;
    }

    const updatedPlant = { ...plantToUpdate };

    if (task === 'Riego') {
      updatedPlant.nextWatering = date;
    } else if (task === 'Fertilización') {
      updatedPlant.nextFertilizing = date;
    }

    this.plantService.updatePlant(updatedPlant);
    this.closeAddModal();
  }

  openEditModal(reminder: Reminder): void {
    this.editingReminder.set(reminder);
    this.editForm.patchValue({ date: reminder.date });
    this.isEditModalVisible.set(true);
  }

  closeEditModal(): void {
    this.isEditModalVisible.set(false);
    this.editingReminder.set(null);
  }

  saveReminder(): void {
    if (this.editForm.invalid || !this.editingReminder()) {
      return;
    }

    const reminder = this.editingReminder()!;
    const updatedPlant = { ...reminder.plant };
    const newDate = this.editForm.value.date;

    if (reminder.task === 'Riego') {
      updatedPlant.nextWatering = newDate;
    } else {
      updatedPlant.nextFertilizing = newDate;
    }

    this.plantService.updatePlant(updatedPlant);
    this.closeEditModal();
  }

  deleteReminder(reminder: Reminder): void {
    if (confirm(`¿Estás seguro de que quieres eliminar este recordatorio de ${reminder.task.toLowerCase()} para "${reminder.plant.name}"?`)) {
      const updatedPlant = { ...reminder.plant };

      if (reminder.task === 'Riego') {
        updatedPlant.nextWatering = ''; 
      } else {
        updatedPlant.nextFertilizing = '';
      }

      this.plantService.updatePlant(updatedPlant);
    }
  }
}