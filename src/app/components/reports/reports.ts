import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MedicineService } from '../../services/medicine';
import { SaleService } from '../../services/sale';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.css']
})
export class ReportsComponent implements OnInit {
  reportType: string = 'sales';
  dateRange: string = 'today';
  startDate: string = '';
  endDate: string = '';
 
  reportsData: any = {};
  isLoading: boolean = false;

  constructor(
    private medicineService: MedicineService,
    private saleService: SaleService
  ) {}

  ngOnInit(): void {
    this.generateReport();
  }

  generateReport(): void {
    this.isLoading = true;
   
    // Simulation de données - À remplacer par vos appels API
    setTimeout(() => {
      this.reportsData = {
        totalSales: 1250000,
        totalMedicines: 45,
        topSelling: [
          { name: 'Paracétamol', quantity: 150, revenue: 75000 },
          { name: 'Amoxicilline', quantity: 89, revenue: 133500 },
          { name: 'Vitamine C', quantity: 67, revenue: 33500 }
        ],
        lowStock: [
          { name: 'Ibuprofène', currentStock: 8, alertThreshold: 15 },
          { name: 'Doliprane', currentStock: 12, alertThreshold: 20 }
        ],
        salesByCategory: [
          { category: 'Antibiotiques', sales: 450000 },
          { category: 'Antidouleurs', sales: 350000 },
          { category: 'Vitamines', sales: 200000 }
        ]
      };
      this.isLoading = false;
    }, 1000);
  }

  exportToPDF(): void {
    console.log('Export PDF des rapports');
    // Implémentez l'export PDF ici
  }

  exportToExcel(): void {
    console.log('Export Excel des rapports');
    // Implémentez l'export Excel ici
  }
}