import { Injectable } from '@angular/core';
import { Sale } from '../models/sale';
import { MedicineService } from './medicine';

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private sales: Sale[] = [];

  constructor(private medicineService: MedicineService) {}

  getAllSales(): Sale[] {
    return this.sales;
  }

  getTodaySales(): Sale[] {
    const today = new Date().toISOString().split('T')[0];
    return this.sales.filter(s => s.saleDate === today);
  }

  addSale(medicineId: number, quantity: number): boolean {
    const medicine = this.medicineService.getMedicineById(medicineId);
    if (!medicine || medicine.quantity < quantity) {
      return false;
    }

    // Mettre à jour le stock
    medicine.quantity -= quantity;
    this.medicineService.updateMedicine(medicine);

    // Ajouter la vente
    const sale: Sale = {
      id: this.sales.length > 0 ? Math.max(...this.sales.map(s => s.id)) + 1 : 1,
      medicineId,
      medicineName: medicine.name,
      quantity,
      totalPrice: medicine.price * quantity,
      saleDate: new Date().toISOString().split('T')[0]
    };

    this.sales.push(sale);
    return true;
  }

  getTotalSalesToday(): number {
    return this.getTodaySales().reduce((total, sale) => total + sale.totalPrice, 0);
  }

  getSalesCountToday(): number {
    return this.getTodaySales().length;
  }
}