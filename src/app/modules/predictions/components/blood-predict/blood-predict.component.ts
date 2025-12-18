import { Component, signal, inject, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BloodService } from '../../../../core/services/blood.service';

interface PredictionResult {
  true_label: string;
  predicted_label: string;
  probabilities: Record<string, number>;
}

interface Probability {
  key: string;
  value: number;
}

@Component({
  selector: 'app-blood-predict',
  imports: [FormsModule, CommonModule],
  templateUrl: './blood-predict.component.html',
  styleUrl: './blood-predict.component.css',
})
export class BloodPredictComponent implements AfterViewInit {
  //servicios
  private router = inject(Router);
  private bloodService = inject(BloodService);

  @ViewChild('cellCanvas') cellCanvas!: ElementRef<HTMLCanvasElement>;

  selectedIndex = signal(0);
  loading = signal(false);
  result = signal<PredictionResult | null>(null);
  imageData = signal<boolean>(false);

  // Diccionario de traducción
  private readonly CLASS_NAMES_MAP: { [key: string]: string } = {
    basophil: 'Basófilo',
    eosinophil: 'Eosinófilo',
    erythroblast: 'Eritroblasto',
    'immature granulocytes(myelocytes, metamyelocytes and promyelocytes)': 'Granulocitos Inmaduros',
    lymphocyte: 'Linfocito',
    monocyte: 'Monocito',
    neutrophil: 'Neutrófilo',
    platelet: 'Plaqueta',
  };

  // Función para traducir labels
  getLabelEsp(nombreEnIngles: string): string {
    return this.CLASS_NAMES_MAP[nombreEnIngles] || nombreEnIngles;
  }

  ngAfterViewInit() {
    // Canvas está listo
  }

  randomizeIndex() {
    this.bloodService.getRandomIndex().subscribe({
      next: (response) => {
        this.selectedIndex.set(response.index);
        this.result.set(null);
        this.imageData.set(false);
      },
      error: (err: any) => {
        console.error('Error fetching random index:', err);
      },
    });
  }

  handlePredict() {
    this.loading.set(true);
    this.imageData.set(false);
    this.result.set(null);

    this.bloodService.predict(this.selectedIndex()).subscribe({
      next: (response) => {
        // Convertir Probabilities a Record<string, number>
        const probabilities: Record<string, number> = {
          basophil: response.probabilities.basophil,
          eosinophil: response.probabilities.eosinophil,
          erythroblast: response.probabilities.erythroblast,
          'immature granulocytes(myelocytes, metamyelocytes and promyelocytes)':
            response.probabilities[
              'immature granulocytes(myelocytes, metamyelocytes and promyelocytes)'
            ],
          lymphocyte: response.probabilities.lymphocyte,
          monocyte: response.probabilities.monocyte,
          neutrophil: response.probabilities.neutrophil,
          platelet: response.probabilities.platelet,
        };

        this.result.set({
          true_label: response.true_label,
          predicted_label: response.predicted_label,
          probabilities,
        });

        this.loading.set(false);

        // Primero indicar que hay imagen para que el canvas se renderice en el DOM
        this.imageData.set(true);

        // Usar requestAnimationFrame para asegurar que el canvas esté renderizado
        requestAnimationFrame(() => {
          this.renderImage(response.image_data);
        });
      },
      error: (err) => {
        console.error('Error al predecir:', err);
        this.loading.set(false);
      },
    });
  }

  private renderImage(imageData: Array<Array<number[]>>) {
    if (!this.cellCanvas || !this.cellCanvas.nativeElement) {
      console.error('Canvas ViewChild not available');
      // Reintentar después de un breve delay
      setTimeout(() => this.renderImage(imageData), 50);
      return;
    }

    const canvas = this.cellCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('Cannot get 2d context');
      return;
    }

    const height = imageData.length;
    const width = imageData[0]?.length || 0;

    canvas.width = width;
    canvas.height = height;

    const imgData = ctx.createImageData(width, height);

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const pixel = imageData[y][x];
        const index = (y * width + x) * 4;

        imgData.data[index] = pixel[0]; // R
        imgData.data[index + 1] = pixel[1]; // G
        imgData.data[index + 2] = pixel[2]; // B
        imgData.data[index + 3] = 255; // A (opacidad completa)
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }

  getSortedProbs(): Probability[] {
    if (!this.result()) return [];
    return Object.entries(this.result()!.probabilities)
      .map(([key, value]) => ({ key, value }))
      .sort((a, b) => b.value - a.value);
  }

  get isMatch(): boolean {
    return this.result()?.predicted_label === this.result()?.true_label;
  }

  get maxConfidence(): number {
    if (!this.result()) return 0;
    return Math.max(...Object.values(this.result()!.probabilities));
  }

  onClose() {
    this.router.navigate(['/predict']);
  }
}
