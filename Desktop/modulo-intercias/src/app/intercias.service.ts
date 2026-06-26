import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interfaces basadas en tus modelos de Django
export interface EmpresaOrigen {
  id?: number;
  negocio: string;
  cuenta: string;
  desc: string;
}

export interface EmpresaIntercia {
  id?: number;
  intercias: string; // Nombre del campo en tu modelo Django
  intercia?: string; // Mapeo auxiliar para tu plantilla HTML
  negocio: string;
  empresa: string;
  cuenta: string;
  desc?: string;
}

export interface RelacionValida {
  id?: number;
  emp: string;
  intercia: string;
}

@Injectable({
  providedIn: 'root'
})
export class InterciasService {
  // URLs quenos dió freddy alberto Ku chan 
  private apiOrigen = 'http://127.0.0.1:8000/api/empresaorigen/';
  private apiIntercia = 'http://127.0.0.1:8000/api/empresaintercia/';
  private apiRelacion = 'http://127.0.0.1:8000/api/relacionvalida/';

  constructor(private http: HttpClient) {}

  // Centralizamos la creación de parámetros de búsqueda
  private obtenerParams(empresa: string, ejercicio: string): HttpParams {
    return new HttpParams()
      .set('empresa', empresa)
      .set('ejercicio', ejercicio);
  }

  getEmpresaOrigen(empresa: string, ejercicio: string): Observable<EmpresaOrigen[]> {
    const params = this.obtenerParams(empresa, ejercicio);
    return this.http.get<EmpresaOrigen[]>(this.apiOrigen, { params });
  }

  getEmpresaIntercia(empresa: string, ejercicio: string): Observable<EmpresaIntercia[]> {
    const params = this.obtenerParams(empresa, ejercicio);
    return this.http.get<EmpresaIntercia[]>(this.apiIntercia, { params });
  }

  getRelacionValida(empresa: string, ejercicio: string): Observable<RelacionValida[]> {
    const params = this.obtenerParams(empresa, ejercicio);
    return this.http.get<RelacionValida[]>(this.apiRelacion, { params });
  }
}