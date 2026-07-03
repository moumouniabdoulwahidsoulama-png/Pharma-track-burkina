import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.html',
  styleUrls: ['./settings.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class SettingsComponent {
  // Informations pharmacie
  pharmacyName: string = 'Pharmacie du Centre';
  pharmacyAddress: string = '123 Avenue de la Nation, Ouagadougou';
  phone: string = '+226 70 12 34 56';
  email: string = 'contact@pharmacie.bf';
 
  // Gestion des stocks
  lowStockThreshold: number = 10;
  expiryAlertDays: number = 30;
 
  // Préférences
  autoBackup: boolean = true;
  lowStockNotifications: boolean = true;
  currency: string = 'FCFA';
 
  // Sécurité
  sessionTimeout: number = 30;

  saveSettings() {
    // Ici tu peux sauvegarder dans localStorage ou envoyer à une API
    const settings = {
      pharmacyInfo: {
        name: this.pharmacyName,
        address: this.pharmacyAddress,
        phone: this.phone,
        email: this.email
      },
      stockSettings: {
        lowStockThreshold: this.lowStockThreshold,
        expiryAlertDays: this.expiryAlertDays
      },
      preferences: {
        autoBackup: this.autoBackup,
        lowStockNotifications: this.lowStockNotifications,
        currency: this.currency
      },
      security: {
        sessionTimeout: this.sessionTimeout
      }
    };
   
    console.log('Paramètres sauvegardés:', settings);
    alert('✅ Paramètres sauvegardés avec succès !');
  }

  resetToDefault() {
    if (confirm('Êtes-vous sûr de vouloir restaurer les valeurs par défaut ?')) {
      this.pharmacyName = '';
      this.pharmacyAddress = '';
      this.phone = '';
      this.email = '';
      this.lowStockThreshold = 10;
      this.expiryAlertDays = 30;
      this.autoBackup = true;
      this.lowStockNotifications = true;
      this.currency = 'FCFA';
      this.sessionTimeout = 30;
     
      alert('🔄 Paramètres restaurés aux valeurs par défaut !');
    }
  }

  changePassword() {
    alert('🔐 Fonctionnalité de changement de mot de passe à implémenter');
    // Ici tu pourrais ouvrir un modal ou naviguer vers une page de changement de mot de passe
  }
}