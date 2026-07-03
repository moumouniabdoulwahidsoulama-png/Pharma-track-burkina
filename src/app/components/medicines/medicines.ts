import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Medicine } from '../../models/medicine';
import { MedicineService } from '../../services/medicine';

@Component({
  selector: 'app-medicines',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medicines.html',
  styleUrls: ['./medicines.css']
})
export class MedicinesComponent implements OnInit {
  medicines: Medicine[] = [];
  searchTerm = '';

  constructor(private medicineService: MedicineService) {}

  ngOnInit(): void {
    this.medicines = this.medicineService.getAllMedicines();
  }

  get filteredMedicines(): Medicine[] {
    if (!this.searchTerm) return this.medicines;
    return this.medicines.filter(medicine =>
      medicine.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      medicine.category.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  deleteMedicine(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce médicament ?')) {
      this.medicineService.deleteMedicine(id);
      this.medicines = this.medicineService.getAllMedicines();
    }
  }
}