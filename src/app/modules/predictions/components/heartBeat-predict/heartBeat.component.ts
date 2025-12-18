import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BeatChartComponent, type BeatData } from './beat-chart/beat-chart.component';
import { RrValuesComponent } from './rr-values/rr-values.component';
import { PredictionResultComponent } from './prediction-result/prediction-result.component';
import { HeartBeatsService } from '../../../../core/services/heartbeats.service';

@Component({
  selector: 'heartBeat-predict',
  standalone: true,
  imports: [FormsModule, BeatChartComponent, RrValuesComponent, PredictionResultComponent],
  templateUrl: './heartBeat.component.html',
  styleUrl: './heartBeat.component.css',
})
export class HeartBeatComponent {
  //Servicios
  private heartBeatService = inject(HeartBeatsService);
  private router = inject(Router);
  // State signals
  threshold = signal(0.5);
  isPredicted = signal(false);
  isCorrect = signal(false);

  // Form values
  selectedPatient = '200';
  selectedBeatType = 'N';

  // Data arrays
  patients = ['200', '201', '202', '203'];
  beatTypes = [
    { value: 'N', label: 'Normal (N)' },
    { value: 'V', label: 'Ventricular (V)' },
  ];

  // Beat data actual
  beatActual = signal<BeatData | null>(null);

  // RR values - inicialmente vacíos
  rrPrev = signal<string | null>(null);
  rrNext = signal<string | null>(null);
  rrRatio = signal<string | null>(null);

  // Loading state
  isLoading = signal(false);

  // Info text
  infoText = signal<string | null>(null);

  // Prediction detail
  predictionDetail = signal<string | null>(null);

  onLoadBeat() {
    // Este método se conectará con el endpoint que use paciente y tipo de latido
    this.isLoading.set(true);
    this.isPredicted.set(false);

    // TODO: Implementar llamada al endpoint con selectedPatient y selectedBeatType
    console.log(
      'Cargando latido para paciente:',
      this.selectedPatient,
      'tipo:',
      this.selectedBeatType
    );

    // Placeholder - conectar con tu endpoint
    this.isLoading.set(false);
  }

  onThresholdChange(event: Event) {
    const value = parseFloat((event.target as HTMLInputElement).value);
    this.threshold.set(value);
  }

  resetThreshold() {
    this.threshold.set(0.5);
  }

  getSliderProgress(): number {
    const min = 0.05;
    const max = 0.95;
    const value = this.threshold();
    return ((value - min) / (max - min)) * 100;
  }

  onPredict() {
    if (!this.beatActual()) {
      return;
    }

    // Verificar que tengamos los valores RR
    const rrPrev = this.rrPrev();
    const rrNext = this.rrNext();
    const rrRatio = this.rrRatio();

    if (!rrPrev || !rrNext || !rrRatio) {
      console.error('Faltan valores RR para hacer la predicción');
      return;
    }

    this.isLoading.set(true);
    this.isPredicted.set(false);

    // Preparar datos para el endpoint
    const data = {
      signal: this.beatActual()!.data,
      rr_intervals: [parseFloat(rrPrev), parseFloat(rrNext), parseFloat(rrRatio)],
    };

    this.heartBeatService.predict(data).subscribe({
      next: (response) => {
        const pred = response.prediction;
        const probaV = response.probability_v;
        const realClass = this.beatActual()!.className;
        const correct = pred === realClass;

        this.isCorrect.set(correct);
        this.isPredicted.set(true);

        // Detalle de la predicción
        this.predictionDetail.set(
          `Prob(V)=${probaV.toFixed(3)} | Umbral=${this.threshold().toFixed(
            2
          )} | Pred=${pred} | Real=${realClass}`
        );

        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al hacer la predicción:', err);
        this.isLoading.set(false);
      },
    });
  }

  onRandomBeat() {
    this.isLoading.set(true);
    this.isPredicted.set(false);

    this.heartBeatService.getRandomHeartBeat().subscribe({
      next: (response) => {
        // Cargar el latido actual con los datos de la señal
        this.beatActual.set({
          index: -1,
          title: `Latido Aleatorio`,
          className: 'N',
          data: response.signal,
        });

        // Asignar valores RR desde la respuesta
        if (response.rr_intervals && response.rr_intervals.length >= 3) {
          const rrPrevVal = response.rr_intervals[0];
          const rrNextVal = response.rr_intervals[1];
          const rrRatioVal = response.rr_intervals[2];

          this.rrPrev.set(rrPrevVal.toFixed(3));
          this.rrNext.set(rrNextVal.toFixed(3));
          this.rrRatio.set(rrRatioVal.toFixed(2));

          // Información del latido
          this.infoText.set(
            `Latido aleatorio | ${response.signal.length} puntos | ` +
              `RR_prev=${rrPrevVal.toFixed(3)}s, RR_next=${rrNextVal.toFixed(
                3
              )}s, ratio=${rrRatioVal.toFixed(2)}`
          );
        } else {
          // Si no hay suficientes valores RR, limpiar
          this.rrPrev.set(null);
          this.rrNext.set(null);
          this.rrRatio.set(null);
          this.infoText.set(`Latido aleatorio | ${response.signal.length} puntos`);
        }

        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al obtener latido aleatorio:', err);
        this.isLoading.set(false);
      },
    });
  }

  onClose() {
    this.router.navigate(['/predict']);
  }
}
