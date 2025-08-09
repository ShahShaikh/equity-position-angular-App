import { Component,OnInit } from '@angular/core';
import { PositionService } from '../../services/position.service';
import { HttpClient,HttpClientModule  } from '@angular/common/http';
import { provideHttpClient } from '@angular/common/http';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';  // import spinner module
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { importProvidersFrom } from '@angular/core';



@Component({
  selector: 'equity-positions',
  imports: [CommonModule, MatProgressSpinnerModule,MatTableModule,HttpClientModule],
  templateUrl: './positions.component.html',
  styleUrl: './positions.component.scss'
})
export class PositionsComponent implements OnInit {
  positions: { securityCode: string; quantity: number }[] = [];
  loading = false;
  error: string | null = null;

  constructor(private positionService: PositionService) {}

  ngOnInit(): void {
    this.fetchPositions();
  }
  fetchPositions(): void {
    this.loading = true;
    this.error = null;

    this.positionService.getPositions().subscribe({
      next: (data) => {
        // Convert returned object into array for *ngFor in template
        this.positions = Object.entries(data).map(([securityCode, quantity]) => ({
          securityCode,
          quantity
        }));
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load positions.';
        this.loading = false;
      }
    });
  }
}
