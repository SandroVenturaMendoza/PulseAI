export interface RandomSampleResponse {
  signal: number[];
  rr_intervals: number[];
}

export interface PredictResponse {
  prediction: string;
  probability_v: number;
}
