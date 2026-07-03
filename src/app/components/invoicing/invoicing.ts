import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-invoicing',
  templateUrl: './invoicing.html',
  styleUrls: ['./invoicing.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class InvoicingComponent {
  showInvoiceForm = false;
  invoiceTotal = 0;

  // Médicaments disponibles
  availableMedicines = [
    { id: 1, name: 'Paracétamol 500mg', price: 500, stock: 100 },
    { id: 2, name: 'Amoxicilline 250mg', price: 1200, stock: 50 },
    { id: 3, name: 'Vitamine C', price: 800, stock: 75 },
    { id: 4, name: 'Antipaludéen', price: 1500, stock: 30 },
    { id: 5, name: 'Antibiotique', price: 2000, stock: 25 }
  ];

  newInvoice = {
    clientName: '',
    clientPhone: '',
    items: [
      { medicineId: '', medicineName: '', quantity: 1, price: 0 }
    ]
  };

  // Données existantes
  totalInvoices = 24;
  totalRevenue = 125000;
  pendingInvoices = 3;
 
  recentInvoices = [
    {
      id: 'FACT-2024-001',
      date: new Date(),
      clientName: 'Marie Ouédraogo',
      amount: 15000,
      items: [
        { medicineName: 'Paracétamol 500mg', quantity: 2, price: 500 }
      ]
    },
    {
      id: 'FACT-2024-002',
      date: new Date(Date.now() - 86400000),
      clientName: 'Pierre Sawadogo',
      amount: 8500,
      items: [
        { medicineName: 'Vitamine C', quantity: 1, price: 800 }
      ]
    }
  ];

  getNextInvoiceNumber(): string {
    const nextNum = this.recentInvoices.length + 1;
    return `FACT-${new Date().getFullYear()}-${nextNum.toString().padStart(3, '0')}`;
  }

  addItem() {
    this.newInvoice.items.push({ medicineId: '', medicineName: '', quantity: 1, price: 0 });
  }

  removeItem(index: number) {
    if (this.newInvoice.items.length > 1) {
      this.newInvoice.items.splice(index, 1);
      this.calculateTotal();
    }
  }

  onMedicineChange(index: number) {
    const selectedMedicine = this.availableMedicines.find(
      med => med.id === Number(this.newInvoice.items[index].medicineId)  // ← CORRECTION: Number()
    );
   
    if (selectedMedicine) {
      this.newInvoice.items[index].medicineName = selectedMedicine.name;
      this.newInvoice.items[index].price = selectedMedicine.price;
      this.calculateTotal();
    } else {
      this.newInvoice.items[index].medicineName = '';
      this.newInvoice.items[index].price = 0;
      this.calculateTotal();
    }
  }

  getMaxQuantity(medicineId: string): number {
    if (!medicineId) return 0;
    const medicine = this.availableMedicines.find(med => med.id === Number(medicineId));  // ← CORRECTION: Number()
    return medicine ? medicine.stock : 0;
  }

  calculateTotal() {
    this.invoiceTotal = this.newInvoice.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }

  createInvoice() {
    if (!this.newInvoice.clientName) {
      alert('Veuillez saisir le nom du client');
      return;
    }

    if (this.invoiceTotal === 0) {
      alert('Veuillez ajouter au moins un article');
      return;
    }

    // Vérifier les stocks
    for (const item of this.newInvoice.items) {
      if (item.medicineId) {
        const medicine = this.availableMedicines.find(med => med.id === Number(item.medicineId));  // ← CORRECTION: Number()
        if (medicine && item.quantity > medicine.stock) {
          alert(`Stock insuffisant pour ${medicine.name}. Stock disponible: ${medicine.stock}`);
          return;
        }
      }
    }

    // Créer la nouvelle facture
    const newInvoice = {
      id: this.getNextInvoiceNumber(),
      date: new Date(),
      clientName: this.newInvoice.clientName,
      clientPhone: this.newInvoice.clientPhone,
      amount: this.invoiceTotal,
      items: this.newInvoice.items.filter(item => item.medicineId) // Filtrer les articles vides
    };

    // Mettre à jour les stocks
    this.updateStocks(newInvoice.items);

    // Ajouter à la liste
    this.recentInvoices.unshift(newInvoice);
    this.totalInvoices++;
    this.totalRevenue += this.invoiceTotal;

    // Réinitialiser le formulaire
    this.cancelInvoice();
   
    alert('Facture créée avec succès ! Total: ' + this.invoiceTotal + ' FCFA');  // ← CORRECTION: Simple alert
  }

  // ← CORRECTION: Ajout de la méthode manquante
  updateStocks(items: any[]) {
    for (const item of items) {
      if (item.medicineId) {
        const medicine = this.availableMedicines.find(med => med.id === Number(item.medicineId));  // ← CORRECTION: Number()
        if (medicine) {
          medicine.stock -= item.quantity;
        }
      }
    }
  }

  // ← CORRECTION: Ajout de la méthode manquante
  cancelInvoice() {
    this.showInvoiceForm = false;
    this.newInvoice = {
      clientName: '',
      clientPhone: '',
      items: [
        { medicineId: '', medicineName: '', quantity: 1, price: 0 }
      ]
    };
    this.invoiceTotal = 0;
  }

  // ← CORRECTION: Ajout de la méthode manquante
  viewInvoice(invoice: any) {
    alert('Détails de la facture ' + invoice.id + '\nClient: ' + invoice.clientName + '\nTotal: ' + invoice.amount + ' FCFA');  // ← CORRECTION: Simple alert
  }
}