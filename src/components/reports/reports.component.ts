import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PlantService } from '../../services/plant.service';
import { Plant } from '../../models/plant.model';

// To inform TypeScript about the global jsPDF variable from the CDN
declare var jspdf: any;

interface ReportActivity {
  plant: Plant;
  activity: 'Riego' | 'Fertilización';
  date: string;
}

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsComponent {
  private plantService = inject(PlantService);
  private plants = this.plantService.getPlants();

  activities = computed(() => {
    const allActivities: ReportActivity[] = [];

    this.plants().forEach(plant => {
      plant.waterLog.forEach(date => {
        allActivities.push({ plant, activity: 'Riego', date });
      });
      plant.fertilizerLog.forEach(date => {
        allActivities.push({ plant, activity: 'Fertilización', date });
      });
    });

    return allActivities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  });

  exportToPdf(): void {
    const doc = new jspdf.jsPDF();
    const activitiesData = this.activities();
    const tableData = activitiesData.map(item => [item.date, item.plant.name, item.activity]);

    (doc as any).autoTable({
      head: [['Fecha', 'Planta', 'Actividad']],
      body: tableData,
      startY: 20,
      headStyles: { fillColor: [34, 139, 34] }, // Green color for header
      didDrawPage: (data: any) => {
        doc.setFontSize(20);
        doc.text('Reporte de Actividad de Plantas', data.settings.margin.left, 15);
      }
    });

    doc.save('reporte_plantas.pdf');
  }
}
