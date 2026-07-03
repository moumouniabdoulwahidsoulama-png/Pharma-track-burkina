import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Medicine } from '../../models/medicine';
import { Sale } from '../../models/sale';
import { MedicineService } from '../../services/medicine'
import { SaleService } from '../../services/sale';

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sales.html',
  styleUrls: ['./sales.css']
})
export class SalesComponent implements OnInit {
  medicines: Medicine[] = [];
  selectedMedicineId: number | null = null;
  quantity = 1;
  sales: Sale[] = [];

  constructor(
    private medicineService: MedicineService,
    private saleService: SaleService
  ) {}

  ngOnInit(): void {
    this.medicines = this.medicineService.getAllMedicines();
    this.sales = this.saleService.getAllSales();
  }

  get selectedMedicine(): Medicine | undefined {
    return this.selectedMedicineId ? this.medicineService.getMedicineById(this.selectedMedicineId) : undefined;
  }

  get totalPrice(): number {
    return this.selectedMedicine ? this.selectedMedicine.price * this.quantity : 0;
  }

  makeSale(): void {
    if (!this.selectedMedicineId || this.quantity <= 0) {
      alert('Veuillez sélectionner un médicament et une quantité valide');
      return;
    }

    if (this.saleService.addSale(this.selectedMedicineId, this.quantity)) {
      alert('Vente enregistrée avec succès!');
      this.selectedMedicineId = null;
      this.quantity = 1;
      this.sales = this.saleService.getAllSales();
    } else {
      alert('Stock insuffisant pour effectuer cette vente');
    }
  }
}