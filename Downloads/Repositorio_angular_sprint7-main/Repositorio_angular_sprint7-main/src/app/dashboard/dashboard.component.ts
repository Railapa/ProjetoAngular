// ARQUIVO FINAL E DEFINITIVO para: src/app/components/dashboard/dashboard.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

// 1. CAMINHOS DE IMPORTAÇÃO CORRIGIDOS (../ em vez de ../../)
import { DashboardService } from '../services/dashboard.service';
import { Veiculo, VeiculosAPI } from '../models/veiculo.model'; // Importando VeiculosAPI também
import { CarroVin } from '../utils/carroVinInterface';
import { MenuComponent } from '../menu/menu.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MenuComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  vehicles: Veiculo[] = [];
  selectedVehicle: Veiculo | undefined;
  carVin: CarroVin | undefined;
  selectCarForms!: FormGroup;
  vinForm!: FormGroup;

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.selectCarForms = new FormGroup({
      carId: new FormControl('')
    });
    this.vinForm = new FormGroup({
      vin: new FormControl('')
    });

    // 2. CORRIGIDO O TIPO DO PARÂMETRO 'apiResponse'
    this.dashboardService.getVehicles().subscribe((apiResponse: VeiculosAPI) => {
      this.vehicles = apiResponse.vehicles;
    });

    this.vinForm.controls['vin'].valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(vinCode => this.dashboardService.buscarVin(vinCode))
    ).subscribe(vinData => {
      this.carVin = vinData;
    });
  }

  onVehicleSelect(event: any): void {
    const vehicleId = event.target.value;
    if (vehicleId) {
      this.selectedVehicle = this.vehicles.find(v => v.id == vehicleId);
    } else {
      this.selectedVehicle = undefined;
    }
  }
}