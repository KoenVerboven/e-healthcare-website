import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule} from '@angular/router';
import {sidebarCategoryItems, sidebarItems} from './sidebar-items';   
import { SidebarCategoryItem } from '../models/SidebarCategoryItem.models';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  sidebarCategoryItems = sidebarCategoryItems;
  categoryItemIcon = "bi bi-chevron-right";



 expandedItems = signal<Set<string>>(new Set());

 toggleSidebarCategory(label: string) {
    this.expandedItems.update(current => {
      const updated = new Set(current);
      updated.has(label) ? updated.delete(label) : updated.add(label);
      return updated;
    });
  }

   isExpanded(label: string): boolean {
    return this.expandedItems().has(label);
  }


}
