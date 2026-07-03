import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-suppliers',
  templateUrl: './suppliers.html',
  styleUrls: ['./suppliers.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class SuppliersComponent {
  showAddForm = false;
  searchTerm = '';
  statusFilter = 'all';
  typeFilter = 'all';
  filteredSuppliers: any[] = [];

  newSupplier = {
    name: '',
    type: 'laboratoire',
    phone: '',
    email: '',
    address: '',
    contactPerson: '',
    paymentTerms: '30',
    active: true,
    productCount: 0
  };

  suppliers = [
    {
      id: 1,
      name: 'Laboratoire Pharma-BF',
      type: 'laboratoire',
      phone: '+226 70 12 34 56',
      email: 'contact@pharmabf.bf',
      address: 'Ouagadougou, Sector 4',
      contactPerson: 'M. Kader Ouédraogo',
      paymentTerms: '30',
      active: true,
      productCount: 15
    },
    {
      id: 2,
      name: 'MediSupply SA',
      type: 'distributeur',
      phone: '+226 79 87 65 43',
      email: 'order@medisupply.bf',
      address: 'Bobo-Dioulasso, Avenue de la Nation',
      contactPerson: 'Mme Aïcha Traoré',
      paymentTerms: '60',
      active: true,
      productCount: 8
    }
  ];

  constructor() {
    this.filteredSuppliers = [...this.suppliers];
  }

  getSupplierTypeLabel(type: string): string {
    const types: { [key: string]: string } = {
      'laboratoire': 'Laboratoire',
      'distributeur': 'Distributeur',
      'grossiste': 'Grossiste',
      'importateur': 'Importateur'
    };
    return types[type] || type;
  }

  isFormValid(): boolean {
    return this.newSupplier.name.trim().length > 0 &&
           this.newSupplier.phone.trim().length > 0;
  }

  submitSupplier() {
    if (!this.isFormValid()) {
      alert('Veuillez remplir les champs obligatoires (Nom et Téléphone)');
      return;
    }

    const supplier = {
      id: Date.now(),
      ...this.newSupplier,
      productCount: 0
    };

    this.suppliers.push(supplier);
    this.filterSuppliers();
   
    // Réinitialiser le formulaire
    this.cancelAdd();
   
    alert('Fournisseur "' + supplier.name + '" ajouté avec succès !');
  }

  cancelAdd() {
    this.showAddForm = false;
    this.newSupplier = {
      name: '',
      type: 'laboratoire',
      phone: '',
      email: '',
      address: '',
      contactPerson: '',
      paymentTerms: '30',
      active: true,
      productCount: 0
    };
  }

  filterSuppliers() {
    this.filteredSuppliers = this.suppliers.filter(supplier => {
      const matchesSearch = supplier.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           supplier.contactPerson?.toLowerCase().includes(this.searchTerm.toLowerCase());
     
      const matchesStatus = this.statusFilter === 'all' ||
                           (this.statusFilter === 'active' && supplier.active) ||
                           (this.statusFilter === 'inactive' && !supplier.active);
     
      const matchesType = this.typeFilter === 'all' || supplier.type === this.typeFilter;
     
      return matchesSearch && matchesStatus && matchesType;
    });
  }

  getActiveSuppliersCount(): number {
    return this.suppliers.filter(s => s.active).length;
  }

  getTotalProducts(): number {
    return this.suppliers.reduce((total, supplier) => total + supplier.productCount, 0);
  }

  editSupplier(supplier: any) {
    alert('Modification de ' + supplier.name + '\nCette fonctionnalité sera implémentée prochainement !');
  }

  deleteSupplier(supplier: any) {
    if (confirm('Êtes-vous sûr de vouloir supprimer définitivement "' + supplier.name + '" ?\nCette action est irréversible.')) {
      this.suppliers = this.suppliers.filter(s => s.id !== supplier.id);
      this.filterSuppliers();
      alert('Fournisseur supprimé avec succès !');
    }
  }

  viewProducts(supplier: any) {
    alert('Médicaments fournis par ' + supplier.name + '\nNombre de produits: ' + supplier.productCount + '\n\nCette fonctionnalité sera implémentée prochainement !');
  }
}