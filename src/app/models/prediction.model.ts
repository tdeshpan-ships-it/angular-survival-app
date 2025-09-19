export interface ModelConfig {
  name: string;
  description: string;
  icon: string;
  color: string;
  fieldGroups: FieldGroup[];
}

export interface FieldGroup {
  id: string;
  title: string;
  fields: string[];
}

export interface FieldDefinition {
  type: 'slider' | 'select' | 'input';
  label: string;
  min?: number;
  max?: number;
  unit?: string;
  defaultValue?: number[];
  options?: FieldOption[];
  placeholder?: string;
  inputType?: string;
}

export interface FieldOption {
  value: string;
  label: string;
}

export interface PredictionResult {
  model: string;
  modelName: string;
  survivalProbability: number;
  confidence: number;
  riskLevel: 'Low' | 'Moderate' | 'High';
  keyFactors: string[];
  survivalCurve: SurvivalDataPoint[];
}

export interface SurvivalDataPoint {
  timePoint: string;
  months: number;
  survival: number;
}