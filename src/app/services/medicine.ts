import { Injectable } from '@angular/core';
import { Medicine } from '../models/medicine';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {
  private medicines: Medicine[] = [
    { id: 1, name: 'Paracétamol', category: 'Antidouleur', price: 500, quantity: 100, expirationDate: '2024-12-31', alertThreshold: 10 },
    { id: 2, name: 'Amoxicilline', category: 'Antibiotique', price: 1500, quantity: 50, expirationDate: '2024-10-15', alertThreshold: 10 },
    { id: 3, name: 'Ibuprofène', category: 'Antidouleur', price: 700, quantity: 5, expirationDate: '2024-11-20', alertThreshold: 10 }
  ];

  constructor() {}

  getAllMedicines(): Medicine[] {
    return this.medicines;
  }

  getMedicineById(id: number): Medicine | undefined {
    return this.medicines.find(m => m.id === id);
  }

  addMedicine(medicine: Medicine): void {
    medicine.id = this.medicines.length > 0 ? Math.max(...this.medicines.map(m => m.id)) + 1 : 1;
    this.medicines.push(medicine);
  }

  updateMedicine(medicine: Medicine): void {
    const index = this.medicines.findIndex(m => m.id === medicine.id);
    if (index !== -1) {
      this.medicines[index] = medicine;
    }
  }

  deleteMedicine(id: number): void {
    this.medicines = this.medicines.filter(m => m.id !== id);
  }

  getLowStockMedicines(): Medicine[] {
    return this.medicines.filter(m => m.quantity <= (m.alertThreshold || 10));
  }
}