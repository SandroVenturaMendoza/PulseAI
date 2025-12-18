export interface RandomIndexResponse {
  index: number;
}
export interface PredictBloodResponse {
  index: number;
  true_label: string;
  predicted_label: string;
  probabilities: Probabilities;
  image_data: Array<Array<number[]>>;
}

export interface Probabilities {
  basophil: number;
  eosinophil: number;
  erythroblast: number;
  'immature granulocytes(myelocytes, metamyelocytes and promyelocytes)': number;
  lymphocyte: number;
  monocyte: number;
  neutrophil: number;
  platelet: number;
}
