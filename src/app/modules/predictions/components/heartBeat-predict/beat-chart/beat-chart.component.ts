import { Component, input, OnInit, signal, effect, OnDestroy } from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

// Registrar todos los componentes de Chart.js
Chart.register(...registerables);

export interface BeatData {
  index: number;
  title: string;
  className: string;
  data: number[]; // Array simple de 360 valores
}

@Component({
  selector: 'app-beat-chart',
  standalone: true,
  imports: [],
  templateUrl: './beat-chart.component.html',
  styleUrl: './beat-chart.component.css',
})
export class BeatChartComponent implements OnInit, OnDestroy {
  beatData = input.required<BeatData>();
  showAxis = input<boolean>(false);

  chartId = signal('');
  private chartInstance: Chart | null = null;

  constructor() {
    effect(() => {
      const data = this.beatData();
      if (data && this.chartId()) {
        // Esperar a que el DOM esté actualizado antes de renderizar
        requestAnimationFrame(() => this.renderChart());
      }
    });
  }

  ngOnInit() {
    this.chartId.set(`chart-${Math.random().toString(36).substr(2, 9)}`);
  }

  ngOnDestroy() {
    // Limpiar instancia de Chart.js
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
  }

  renderChart() {
    const data = this.beatData();
    const canvas = document.getElementById(this.chartId()) as HTMLCanvasElement;
    if (!canvas) {
      console.error('Canvas not found:', this.chartId());
      return;
    }

    // Destruir chart anterior si existe
    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }

    // Limpiar canvas completamente
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resetear dimensiones del canvas
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Preparar datos para Chart.js
    const yValues = data.data;
    const labels = Array.from({ length: yValues.length }, (_, i) => i);

    const config: ChartConfiguration<'line'> = {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: data.title,
            data: yValues,
            borderColor: getComputedStyle(document.documentElement)
              .getPropertyValue('--primary')
              .trim(),
            backgroundColor: 'transparent',
            borderWidth: 1.5,
            pointRadius: 0,
            pointHitRadius: 8,
            tension: 0,
          },
        ],
      },
      options: {
        responsive: false,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            enabled: true,
            mode: 'index',
            intersect: false,
            backgroundColor: '#000000',
            titleColor: '#ffffff',
            bodyColor: '#ffffff',
            borderColor: getComputedStyle(document.documentElement)
              .getPropertyValue('--primary')
              .trim(),
            borderWidth: 2,
            padding: 14,
            displayColors: false,
            titleFont: {
              size: 14,
              weight: 'bold',
              family: 'Inter, system-ui, -apple-system, sans-serif',
            },
            bodyFont: {
              size: 13,
              weight: 'normal',
              family: 'Inter, system-ui, -apple-system, sans-serif',
            },
            cornerRadius: 6,
            callbacks: {
              title: (context) => `Muestra: ${context[0].label}`,
              label: (context) => `Valor: ${context.parsed.y?.toFixed(3) || '0'}`,
            },
          },
        },
        scales: {
          x: {
            display: this.showAxis(),
            title: {
              display: this.showAxis(),
              text: 'Muestra (0..359)',
              color: getComputedStyle(document.documentElement)
                .getPropertyValue('--muted-foreground')
                .trim(),
              font: {
                size: 11,
              },
            },
            grid: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--border').trim(),
              lineWidth: 0.5,
            },
            ticks: {
              color: getComputedStyle(document.documentElement)
                .getPropertyValue('--muted-foreground')
                .trim(),
              maxTicksLimit: 8,
              font: {
                size: 11,
              },
            },
          },
          y: {
            display: true,
            title: {
              display: this.showAxis(),
              text: 'z-score',
              color: getComputedStyle(document.documentElement)
                .getPropertyValue('--muted-foreground')
                .trim(),
              font: {
                size: 11,
              },
            },
            grid: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--border').trim(),
              lineWidth: 0.5,
            },
            ticks: {
              color: getComputedStyle(document.documentElement)
                .getPropertyValue('--muted-foreground')
                .trim(),
              font: {
                size: 11,
              },
            },
          },
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false,
        },
      },
    };

    // Crear nueva instancia de Chart.js
    this.chartInstance = new Chart(ctx, config);
  }
}
