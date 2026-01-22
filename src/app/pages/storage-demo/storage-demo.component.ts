import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LocalStorageService } from '../../core/services/local-storage.service';

@Component({
  selector: 'app-storage-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './storage-demo.component.html',
  styleUrl: './storage-demo.component.css'
})
export class StorageDemoComponent implements OnInit {
  private storageService = inject(LocalStorageService);

  public key = '';
  public value = '';
  public storedItems: { key: string, value: any }[] = [];

  ngOnInit() {
    this.refreshItems();
  }

  saveItem() {
    if (this.key && this.value) {
      this.storageService.setItem(this.key, this.value);
      this.key = '';
      this.value = '';
      this.refreshItems();
    }
  }

  removeItem(key: string) {
    this.storageService.removeItem(key);
    this.refreshItems();
  }

  clearAll() {
    this.storageService.clear();
    this.refreshItems();
  }

  refreshItems() {
    const keys = this.storageService.getAllKeys();
    this.storedItems = keys.map(k => ({
      key: k,
      value: this.storageService.getItem(k)
    }));
  }
}
