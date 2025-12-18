import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { RandomIndexResponse, PredictBloodResponse } from '../interfaces/blood-response.interface';

@Injectable({ providedIn: 'root' })
export class BloodService {
  //Servicios
  private http = inject(HttpClient);

  private baseUrl = `${environment.API_URL}/blood`;

  private apiUrl = {
    randomIndex: `${this.baseUrl}/random-index`,
    predict: `${this.baseUrl}/predict/{index}`,
  };

  getRandomIndex() {
    return this.http.get<RandomIndexResponse>(this.apiUrl.randomIndex);
  }

  predict(index: number) {
    const url = this.apiUrl.predict.replace('{index}', index.toString());
    return this.http.get<PredictBloodResponse>(url);
  }
}
