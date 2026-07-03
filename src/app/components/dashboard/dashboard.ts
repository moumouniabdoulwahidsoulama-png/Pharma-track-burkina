import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MedicineService } from '../../services/medicine';
import { Medicine } from '../../models/medicine';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  totalMedicines: number = 0;
  totalSalesToday: number = 125000;
  lowStockMedicines: Medicine[] = [];

  constructor(private medicineService: MedicineService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Données simulées pour l'instant
    this.totalMedicines = 45;
    this.lowStockMedicines = [
      { id: 1, name: 'Paracétamol', quantity: 8, alertThreshold: 15, price: 500, category: 'Antidouleur', expirationDate: '2024-12-31' },
      { id: 2, name: 'Amoxicilline', quantity: 3, alertThreshold: 10, price: 1500, category: 'Antibiotique', expirationDate: '2024-11-30' },
      { id: 3, name: 'Ibuprofène', quantity: 12, alertThreshold: 20, price: 600, category: 'Antidouleur', expirationDate: '2025-01-15' }
    ];
   
    // Décommentez plus tard pour utiliser le vrai service
    /*
    this.medicineService.getAllMedicines().subscribe(medicines => {
      this.totalMedicines = medicines.length;
      this.lowStockMedicines = medicines.filter(med => med.quantity <= med.alertThreshold);
    });
    */
  }
}