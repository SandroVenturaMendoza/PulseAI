import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { RandomSampleResponse, PredictResponse } from '../interfaces/heartBeat-response.interface';

@Injectable({ providedIn: 'root' })
export class HeartBeatsService {
  //Servicios
  private http = inject(HttpClient);

  private apiUrl = {
    heartBeatByIndex: `${environment.API_URL}/get-sample/{index}`,
    randomHeartBeat: `${environment.API_URL}/get-random-sample`,
    predict: `${environment.API_URL}/predict`,
  };

  getHeartBeatByIndex(index: number) {
    const url = this.apiUrl.heartBeatByIndex.replace('{index}', index.toString());
    return this.http.get<any>(url);
  }

  getRandomHeartBeat() {
    return this.http.get<RandomSampleResponse>(this.apiUrl.randomHeartBeat);
  }

  predict(data: { signal: number[]; rr_intervals: number[] }) {
    return this.http.post<PredictResponse>(this.apiUrl.predict, data);
  }
}
