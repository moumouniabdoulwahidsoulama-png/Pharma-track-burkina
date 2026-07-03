import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Medicine } from '../../models/medicine';
import { MedicineService } from '../../services/medicine';

@Component({
  selector: 'app-add-medicine',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-medicine.html',
  styleUrls: ['./add-medicine.css'],
  providers: [DecimalPipe]
})
export class AddMedicineComponent {
  medicine: Medicine = {
    id: 0,
    name: '',
    category: '',
    price: 0,
    quantity: 0,
    expirationDate: '',
    alertThreshold: 10
  };

  constructor(
    private medicineService: MedicineService,
    private router: Router
  ) {}

  addMedicine(): void {
    if (this.isFormValid()) {
      this.medicineService.addMedicine(this.medicine);
      alert('Médicament ajouté avec succès!');
      this.router.navigate(['/medicines']);
    } else {
      alert('Veuillez remplir tous les champs correctement');
    }
  }

  isFormValid(): boolean {
    return this.medicine.name.trim() !== '' &&
           this.medicine.category.trim() !== '' &&
           this.medicine.price > 0 &&
           this.medicine.quantity >= 0 &&
           this.medicine.expirationDate !== '';
  }

  goBack(): void {
    this.router.navigate(['/medicines']);
  }
}