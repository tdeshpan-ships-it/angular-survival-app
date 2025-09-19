import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ModelConfig, FieldDefinition, PredictionResult } from '../models/prediction.model';

@Injectable({
  providedIn: 'root'
})
export class PredictionService {
  // Model configurations
  MODEL_CONFIGS: { [key: string]: ModelConfig } = {
    clinical: {
      name: 'Clinical Model',
      description: 'Based on clinical data and vital signs',
      icon: 'stethoscope',
      color: 'text-blue-600',
      fieldGroups: [
        {
          id: 'demographics',
          title: 'Demographics',
          fields: ['age', 'gender', 'weight', 'height']
        },
        {
          id: 'vitals',
          title: 'Vital Signs',
          fields: ['bloodPressure', 'heartRate', 'temperature', 'oxygenSaturation', 'respiratoryRate']
        },
        {
          id: 'medical',
          title: 'Medical History',
          fields: ['chronicConditions', 'surgicalHistory', 'medications', 'allergies']
        }
      ]
    },
    lifestyle: {
      name: 'Lifestyle Model',
      description: 'Focused on lifestyle and behavioral factors',
      icon: 'heart',
      color: 'text-green-600',
      fieldGroups: [
        {
          id: 'demographics',
          title: 'Demographics',
          fields: ['age', 'gender', 'weight', 'height']
        },
        {
          id: 'lifestyle',
          title: 'Lifestyle Factors',
          fields: ['smoking', 'alcohol', 'exercise', 'diet', 'sleep', 'stressLevel']
        },
        {
          id: 'environment',
          title: 'Environmental',
          fields: ['environmentalFactors', 'occupationalHazards', 'socialSupport']
        }
      ]
    },
    genetic: {
      name: 'Genetic Model',
      description: 'Incorporates genetic and hereditary factors',
      icon: 'dna',
      color: 'text-purple-600',
      fieldGroups: [
        {
          id: 'demographics',
          title: 'Demographics',
          fields: ['age', 'gender', 'ethnicity']
        },
        {
          id: 'genetic',
          title: 'Genetic Factors',
          fields: ['familyHistory', 'geneticMarkers', 'inheritedConditions']
        },
        {
          id: 'medical',
          title: 'Medical History',
          fields: ['chronicConditions', 'medications']
        }
      ]
    },
    population: {
      name: 'Population Model',
      description: 'Based on population statistics and demographics',
      icon: 'users',
      color: 'text-orange-600',
      fieldGroups: [
        {
          id: 'demographics',
          title: 'Demographics',
          fields: ['age', 'gender', 'ethnicity', 'location', 'socioeconomicStatus']
        },
        {
          id: 'population',
          title: 'Population Factors',
          fields: ['education', 'income', 'insurance', 'accessToCare']
        },
        {
          id: 'lifestyle',
          title: 'Basic Lifestyle',
          fields: ['smoking', 'exercise']
        }
      ]
    }
  };

  // Field definitions
  FIELD_DEFINITIONS: { [key: string]: FieldDefinition } = {
    // Demographics
    age: { type: 'slider', label: 'Age', min: 0, max: 100, unit: 'years', defaultValue: [45] },
    gender: { 
      type: 'select', 
      label: 'Gender', 
      options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
        { value: 'other', label: 'Other' }
      ]
    },
    weight: { type: 'input', label: 'Weight (kg)', placeholder: '70', inputType: 'number' },
    height: { type: 'input', label: 'Height (cm)', placeholder: '175', inputType: 'number' },
    ethnicity: { 
      type: 'select', 
      label: 'Ethnicity', 
      options: [
        { value: 'caucasian', label: 'Caucasian' },
        { value: 'african', label: 'African American' },
        { value: 'hispanic', label: 'Hispanic' },
        { value: 'asian', label: 'Asian' },
        { value: 'other', label: 'Other' }
      ]
    },
    location: { 
      type: 'select', 
      label: 'Geographic Location', 
      options: [
        { value: 'urban', label: 'Urban' },
        { value: 'suburban', label: 'Suburban' },
        { value: 'rural', label: 'Rural' }
      ]
    },
    
    // Medical
    chronicConditions: { 
      type: 'select', 
      label: 'Primary Chronic Condition', 
      options: [
        { value: 'none', label: 'None' },
        { value: 'diabetes', label: 'Diabetes' },
        { value: 'hypertension', label: 'Hypertension' },
        { value: 'heart_disease', label: 'Heart Disease' },
        { value: 'cancer', label: 'Cancer' }
      ]
    },
    surgicalHistory: { type: 'input', label: 'Previous Surgeries', placeholder: 'List major surgeries' },
    medications: { type: 'input', label: 'Current Medications', placeholder: 'List current medications' },
    allergies: { type: 'input', label: 'Allergies', placeholder: 'List known allergies' },
    
    // Vitals
    bloodPressure: { type: 'input', label: 'Blood Pressure', placeholder: '120/80' },
    heartRate: { type: 'slider', label: 'Heart Rate', min: 40, max: 200, unit: 'bpm', defaultValue: [70] },
    temperature: { type: 'input', label: 'Body Temperature (°C)', placeholder: '36.5', inputType: 'number' },
    oxygenSaturation: { type: 'slider', label: 'Oxygen Saturation', min: 80, max: 100, unit: '%', defaultValue: [98] },
    respiratoryRate: { type: 'slider', label: 'Respiratory Rate', min: 10, max: 40, unit: '/min', defaultValue: [16] },
    
    // Lifestyle
    smoking: { 
      type: 'select', 
      label: 'Smoking Status', 
      options: [
        { value: 'never', label: 'Never smoked' },
        { value: 'former', label: 'Former smoker' },
        { value: 'current', label: 'Current smoker' }
      ]
    },
    alcohol: { 
      type: 'select', 
      label: 'Alcohol Consumption', 
      options: [
        { value: 'none', label: 'None' },
        { value: 'light', label: 'Light (1-3 drinks/week)' },
        { value: 'moderate', label: 'Moderate (4-14 drinks/week)' },
        { value: 'heavy', label: 'Heavy (15+ drinks/week)' }
      ]
    },
    exercise: { type: 'slider', label: 'Exercise', min: 0, max: 7, unit: 'days/week', defaultValue: [3] },
    diet: { 
      type: 'select', 
      label: 'Diet Type', 
      options: [
        { value: 'standard', label: 'Standard' },
        { value: 'mediterranean', label: 'Mediterranean' },
        { value: 'vegetarian', label: 'Vegetarian' },
        { value: 'vegan', label: 'Vegan' }
      ]
    },
    sleep: { type: 'slider', label: 'Sleep Duration', min: 3, max: 12, unit: 'hours/night', defaultValue: [7] },
    stressLevel: { type: 'slider', label: 'Stress Level', min: 1, max: 10, unit: '/10', defaultValue: [5] },
    
    // Environment
    environmentalFactors: { type: 'input', label: 'Environmental Factors', placeholder: 'e.g., pollution exposure, radiation' },
    occupationalHazards: { type: 'input', label: 'Occupational Hazards', placeholder: 'e.g., chemical exposure, physical stress' },
    socialSupport: { 
      type: 'select', 
      label: 'Social Support Level', 
      options: [
        { value: 'high', label: 'High' },
        { value: 'moderate', label: 'Moderate' },
        { value: 'low', label: 'Low' }
      ]
    },
    
    // Genetic
    familyHistory: { 
      type: 'select', 
      label: 'Family History', 
      options: [
        { value: 'none', label: 'No significant history' },
        { value: 'heart_disease', label: 'Heart Disease' },
        { value: 'cancer', label: 'Cancer' },
        { value: 'diabetes', label: 'Diabetes' },
        { value: 'multiple', label: 'Multiple conditions' }
      ]
    },
    geneticMarkers: { type: 'input', label: 'Known Genetic Markers', placeholder: 'e.g., BRCA1, APOE4' },
    inheritedConditions: { type: 'input', label: 'Inherited Conditions', placeholder: 'Known genetic conditions' },
    
    // Population
    socioeconomicStatus: { 
      type: 'select', 
      label: 'Socioeconomic Status', 
      options: [
        { value: 'low', label: 'Low' },
        { value: 'middle', label: 'Middle' },
        { value: 'high', label: 'High' }
      ]
    },
    education: { 
      type: 'select', 
      label: 'Education Level', 
      options: [
        { value: 'high_school', label: 'High School' },
        { value: 'college', label: 'College' },
        { value: 'graduate', label: 'Graduate Degree' }
      ]
    },
    income: { 
      type: 'select', 
      label: 'Annual Income', 
      options: [
        { value: 'low', label: 'Under $30k' },
        { value: 'middle', label: '$30k - $75k' },
        { value: 'high', label: 'Over $75k' }
      ]
    },
    insurance: { 
      type: 'select', 
      label: 'Insurance Status', 
      options: [
        { value: 'none', label: 'Uninsured' },
        { value: 'public', label: 'Public Insurance' },
        { value: 'private', label: 'Private Insurance' }
      ]
    },
    accessToCare: { 
      type: 'select', 
      label: 'Access to Healthcare', 
      options: [
        { value: 'limited', label: 'Limited' },
        { value: 'moderate', label: 'Moderate' },
        { value: 'good', label: 'Good' }
      ]
    }
  };

  getModelConfigs(): { [key: string]: ModelConfig } {
    return this.MODEL_CONFIGS;
  }

  getFieldDefinitions(): { [key: string]: FieldDefinition } {
    return this.FIELD_DEFINITIONS;
  }

  getKeyFactorsForModel(model: string): string[] {
    const factors: { [key: string]: string[] } = {
      clinical: ['Vital Signs', 'Medical History', 'Age'],
      lifestyle: ['Exercise Level', 'Smoking Status', 'Stress Level'],
      genetic: ['Family History', 'Genetic Markers', 'Age'],
      population: ['Socioeconomic Status', 'Access to Care', 'Education']
    };
    return factors[model] || ['Age', 'General Health', 'Risk Factors'];
  }

  // Generate survival curve data based on the base survival probability
  generateSurvivalCurve(baseSurvival: number, riskLevel: string): any[] {
    const baseDecline = riskLevel === 'High' ? 0.08 : riskLevel === 'Moderate' ? 0.05 : 0.03;
    
    return [
      { timePoint: '6 months', months: 6, survival: Math.max(baseSurvival - (baseDecline * 0.5), 0) },
      { timePoint: '1 year', months: 12, survival: Math.max(baseSurvival - baseDecline, 0) },
      { timePoint: '2 years', months: 24, survival: Math.max(baseSurvival - (baseDecline * 2), 0) },
      { timePoint: '3 years', months: 36, survival: Math.max(baseSurvival - (baseDecline * 3), 0) },
      { timePoint: '5 years', months: 60, survival: Math.max(baseSurvival - (baseDecline * 5), 0) },
      { timePoint: '10 years', months: 120, survival: Math.max(baseSurvival - (baseDecline * 8), 0) }
    ];
  }

  // Mock prediction API call
  predict(model: string, formData: any): Observable<PredictionResult> {
    // Simulate API call delay
    const riskLevel: 'Low' | 'Moderate' | 'High' = Math.random() > 0.6 ? 'Low' : Math.random() > 0.3 ? 'Moderate' : 'High';
    
    return of({
      model: model,
      modelName: this.MODEL_CONFIGS[model].name,
      survivalProbability: Math.random() * 30 + 70, // 70-100%
      confidence: Math.random() * 20 + 80, // 80-100%
      riskLevel: riskLevel,
      keyFactors: this.getKeyFactorsForModel(model),
      survivalCurve: []
    } as PredictionResult).pipe(
      delay(2000)
    );
  }
}