import { Component, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { forkJoin, Subscription } from 'rxjs'; // 1. Importamos herramientas de RxJS
import { InterciasService, EmpresaOrigen, EmpresaIntercia, RelacionValida } from './intercias.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, ButtonModule, DropdownModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnDestroy { // 2. Implementamos OnDestroy para limpiar memoria
  private interciasService = inject(InterciasService);
  private querySubscription?: Subscription; // Guardián de la suscripción

  // Catálogos
  empresas = [{ label: '03B01 - PLAYA JADE AZUL SA DE CV', value: '03B01' }];
  ejercicios = [{ label: '26', value: '26' }];
  
  // Tipado corregido en lugar de 'any'
  selectedEmpresa: string | null = null;
  selectedEjercicio: string | null = null;

  datosOrigen: EmpresaOrigen[] = [];
  datosIntercia: EmpresaIntercia[] = [];
  datosRelacion: RelacionValida[] = [];
  
  loading: boolean = false; // Tip extra: Controlar estados de carga en PrimeNG

  consultar(): void {
    if (!this.selectedEmpresa || !this.selectedEjercicio) {
      console.warn('Validación Front: Ambos campos son obligatorios.');
      return;
    }

    this.loading = true;

    // 3. Cancelamos cualquier petición previa activa si el usuario vuelve a dar clic rápido
    this.querySubscription?.unsubscribe();

    // 4. forkJoin ejecuta las 3 peticiones en paralelo y espera a que TODAS terminen exitosamente
    this.querySubscription = forkJoin({
      origen: this.interciasService.getEmpresaOrigen(this.selectedEmpresa, this.selectedEjercicio),
      intercia: this.interciasService.getEmpresaIntercia(this.selectedEmpresa, this.selectedEjercicio),
      relacion: this.interciasService.getRelacionValida(this.selectedEmpresa, this.selectedEjercicio)
    }).subscribe({
      next: ({ origen, intercia, relacion }) => {
        this.datosOrigen = origen;
        this.datosRelacion = relacion;
        
        // Mapeo dinámico centralizado
        this.datosIntercia = intercia.map(item => ({
          ...item,
          intercia: item.intercias
        }));
        
        this.loading = false;
      },
      error: (err) => {
        console.error('Error global en la consulta paralela:', err);
        this.loading = false;
      }
    });
  }

  // 5. Limpieza automática si el componente se destruye
  ngOnDestroy(): void {
    this.querySubscription?.unsubscribe();
  }
}
