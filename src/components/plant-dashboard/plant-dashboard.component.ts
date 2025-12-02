
import { ChangeDetectionStrategy, Component, inject, signal, output } from '@angular/core';
import { PlantService } from '../../services/plant.service';
import { Plant } from '../../models/plant.model';
import { PlantDetailComponent } from '../plant-detail/plant-detail.component';
import { AddPlantComponent } from '../add-plant/add-plant.component';
import { RemindersComponent } from '../reminders/reminders.component';
import { ReportsComponent } from '../reports/reports.component';

@Component({
  selector: 'app-plant-dashboard',
  templateUrl: './plant-dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PlantDetailComponent, AddPlantComponent, RemindersComponent, ReportsComponent],
})
export class PlantDashboardComponent {
  private plantService = inject(PlantService);
  plants = this.plantService.getPlants();
  
  selectedPlant = signal<Plant | null>(null);
  showForm = signal(false);
  editingPlant = signal<Plant | null>(null);
  currentView = signal<'list' | 'reminders' | 'reports'>('list');

  logout = output<void>();

  onLogout(): void {
    this.logout.emit();
  }

  setView(view: 'list' | 'reminders' | 'reports'): void {
    this.currentView.set(view);
  }

  viewPlantDetails(plant: Plant): void {
    this.selectedPlant.set(plant);
  }

  closeDetails(): void {
    this.selectedPlant.set(null);
  }

  showAddForm(): void {
    this.editingPlant.set(null);
    this.showForm.set(true);
  }

  showEditForm(plant: Plant): void {
    this.editingPlant.set(plant);
    this.showForm.set(true);
  }

  hideForm(): void {
    this.showForm.set(false);
    this.editingPlant.set(null);
  }

  handleSave(plantData: Omit<Plant, 'id' | 'waterLog' | 'fertilizerLog'>): void {
    if (this.editingPlant()) {
      const updatedPlant: Plant = { 
        ...this.editingPlant()!, 
        ...plantData 
      };
      this.plantService.updatePlant(updatedPlant);
    } else {
      this.plantService.addPlant(plantData);
    }
    this.hideForm();
  }

  deletePlant(plant: Plant): void {
    if (confirm(`¿Estás seguro de que quieres eliminar "${plant.name}"?`)) {
      this.plantService.deletePlant(plant.id);
    }
  }
}
