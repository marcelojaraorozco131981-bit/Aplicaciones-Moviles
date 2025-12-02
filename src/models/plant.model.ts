export interface Plant {
  id: number;
  name: string;
  location: string;
  nextWatering: string;
  nextFertilizing: string;
  imageUrl: string;
  waterLog: string[];
  fertilizerLog: string[];
}
