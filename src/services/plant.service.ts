import { Injectable, signal } from '@angular/core';
import { Plant } from '../models/plant.model';

@Injectable({
  providedIn: 'root',
})
export class PlantService {
  private plants = signal<Plant[]>([
    {
      id: 1,
      name: 'Monstera Deliciosa',
      location: 'Sala de estar',
      nextWatering: '2024-08-10',
      nextFertilizing: '2024-08-20',
      imageUrl: 'https://picsum.photos/id/106/800/600',
      waterLog: ['2024-07-28', '2024-07-21', '2024-07-14'],
      fertilizerLog: ['2024-07-15'],
    },
    {
      id: 2,
      name: 'Ficus Lyrata',
      location: 'Oficina en casa',
      nextWatering: '2024-08-12',
      nextFertilizing: '2024-09-01',
      imageUrl: 'https://picsum.photos/id/119/800/600',
      waterLog: ['2024-07-25', '2024-07-15', '2024-07-05'],
      fertilizerLog: ['2024-07-01', '2024-05-20'],
    },
    {
      id: 3,
      name: 'Sansevieria Trifasciata',
      location: 'Dormitorio',
      nextWatering: '2024-08-15',
      nextFertilizing: '2024-10-01',
      imageUrl: 'https://picsum.photos/id/152/800/600',
      waterLog: ['2024-07-20', '2024-07-01'],
      fertilizerLog: ['2024-06-01'],
    },
    {
      id: 4,
      name: 'Pilea Peperomioides',
      location: 'Cocina',
      nextWatering: '2024-08-08',
      nextFertilizing: '2024-08-18',
      imageUrl: 'https://picsum.photos/id/163/800/600',
      waterLog: ['2024-07-29', '2024-07-23', '2024-07-17'],
      fertilizerLog: ['2024-07-10'],
    },
    {
      id: 5,
      name: 'Helecho de Boston',
      location: 'Baño',
      nextWatering: '2024-08-05',
      nextFertilizing: '2024-08-15',
      imageUrl: 'https://picsum.photos/id/211/800/600',
      waterLog: ['2024-07-30', '2024-07-28', '2024-07-26'],
      fertilizerLog: ['2024-07-25', '2024-07-11'],
    },
  ]);

  getPlants() {
    return this.plants.asReadonly();
  }

  addPlant(plantData: Omit<Plant, 'id' | 'waterLog' | 'fertilizerLog'>) {
    const newId = this.plants().length > 0 ? Math.max(...this.plants().map(p => p.id)) + 1 : 1;
    const newPlant: Plant = {
      ...plantData,
      id: newId,
      waterLog: [],
      fertilizerLog: [],
    };
    this.plants.update(plants => [...plants, newPlant]);
  }

  updatePlant(updatedPlant: Plant) {
    this.plants.update(plants =>
      plants.map(p => (p.id === updatedPlant.id ? updatedPlant : p))
    );
  }

  deletePlant(plantId: number) {
    this.plants.update(plants => plants.filter(p => p.id !== plantId));
  }
}
