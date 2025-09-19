import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

// Interfaces
interface ModelConfig {
  name: string;
  description: string;
  icon: string;
  color: string;
  fieldGroups: FieldGroup[];
}

interface FieldGroup {
  id: string;
  title: string;
  fields: string[];
}

interface FieldDefinition {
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

interface FieldOption {
  value: string;
  label: string;
}

interface PredictionResult {
  model: string;
  modelName: string;
  survivalProbability: number;
  confidence: number;
  riskLevel: 'Low' | 'Moderate' | 'High';
  keyFactors: string[];
  survivalCurve: SurvivalDataPoint[];
}

interface SurvivalDataPoint {
  timePoint: string;
  months: number;
  survival: number;
}

@Component({
  selector: 'app-root',
  template: `
    <div class="min-h-screen bg-background">
      <!-- Hero Section -->
      <div class="bg-gradient-to-b from-primary/5 to-background py-12 px-4 sm:py-20">
        <div class="max-w-4xl mx-auto text-center">
          <div class="flex justify-center mb-6">
            <div class="p-4 bg-primary/10 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
          </div>
          <h1 class="mb-4 text-3xl sm:text-4xl md:text-5xl font-bold">Multi-Model Survival Predictor</h1>
          <p class="text-lg sm:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            Advanced AI-powered survival probability analysis for clinical decision-making
          </p>
          <div class="flex justify-center gap-3 flex-wrap">
            <span class="px-3 py-1.5 bg-muted rounded-full text-sm flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              4 AI Models
            </span>
            <span class="px-3 py-1.5 bg-muted rounded-full text-sm flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Specialized Analysis
            </span>
            <span class="px-3 py-1.5 bg-muted rounded-full text-sm flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/></svg>
              Medical Grade
            </span>
          </div>
        </div>
      </div>

      <div class="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        <!-- Model Selection -->
        <div class="card mb-6 sm:mb-8">
          <div class="card-header">
            <h2 class="card-title">Select Prediction Model</h2>
            <p class="card-description">
              Choose the model that best fits your available data and analysis needs
            </p>
          </div>
          
          <!-- Tabs -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-muted rounded-lg p-1">
            <button 
              *ngFor="let model of modelKeys" 
              (click)="selectModel(model)"
              [class]="selectedModel === model ? 'flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-card text-foreground shadow-sm' : 'flex items-center justify-center gap-2 py-2 px-3 rounded-md text-muted-foreground hover:bg-accent'"
            >
              <svg *ngIf="getModelIcon(model) === 'stethoscope'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <svg *ngIf="getModelIcon(model) === 'heart'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/></svg>
              <svg *ngIf="getModelIcon(model) === 'dna'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="M3 2a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4l2-4 2 4h4l2-4 2 4h4a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/></svg>
              <svg *ngIf="getModelIcon(model) === 'users'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <span class="hidden xs:inline">{{ getModelName(model) }}</span>
            </button>
          </div>
          
          <!-- Model info -->
          <div class="flex items-center gap-3 p-4 bg-muted/50 rounded-lg mt-4">
            <svg *ngIf="currentModel.icon === 'stethoscope'" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-blue-600"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <svg *ngIf="currentModel.icon === 'heart'" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-600"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/></svg>
            <svg *ngIf="currentModel.icon === 'dna'" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-purple-600"><path d="M2 12h20"/><path d="M3 2a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4l2-4 2 4h4l2-4 2 4h4a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/></svg>
            <svg *ngIf="currentModel.icon === 'users'" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-orange-600"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            <div>
              <h3 class="font-medium">{{ currentModel.name }}</h3>
              <p class="text-sm text-muted-foreground">{{ currentModel.description }}</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <!-- Form Section -->
          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Patient Information - {{ currentModel.name }}</h2>
              <p class="card-description">
                Fill out the fields relevant to the {{ currentModel.name.toLowerCase() }} analysis
              </p>
            </div>
            
            <!-- Accordion -->
            <div class="space-y-2">
              <div *ngFor="let group of currentModel.fieldGroups" class="accordion">
                <div class="accordion-item">
                  <h3 class="accordion-header">
                    <button 
                      (click)="toggleGroup(group.id)"
                      [class]="'accordion-button' + (openGroups.includes(group.id) ? '' : ' collapsed')"
                      type="button"
                    >
                      {{ group.title }}
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        stroke-width="2" 
                        stroke-linecap="round" 
                        stroke-linejoin="round" 
                        class="transition-transform duration-200"
                        [class.rotate-180]="openGroups.includes(group.id)"
                      >
                        <path d="m6 9 6 6 6-6"/>
                      </svg>
                    </button>
                  </h3>
                  <div 
                    [class]="'accordion-collapse' + (openGroups.includes(group.id) ? ' show' : '')"
                  >
                    <div class="accordion-body space-y-4">
                      <div *ngFor="let fieldKey of group.fields" class="form-group">
                        <div *ngIf="getFieldDefinition(fieldKey).type === 'slider'">
                          <label class="form-label">
                            {{ getFieldDefinition(fieldKey).label }}: {{ formData[fieldKey] }} {{ getFieldDefinition(fieldKey).unit }}
                          </label>
                          <input 
                            type="range" 
                            [min]="getFieldDefinition(fieldKey).min" 
                            [max]="getFieldDefinition(fieldKey).max" 
                            [value]="formData[fieldKey]" 
                            (input)="updateFormData(fieldKey, $event)"
                            class="form-range"
                          >
                        </div>
                        
                        <div *ngIf="getFieldDefinition(fieldKey).type === 'select'">
                          <label class="form-label">{{ getFieldDefinition(fieldKey).label }}</label>
                          <select 
                            (change)="updateFormData(fieldKey, $event)"
                            class="form-control form-select"
                          >
                            <option value="">Select {{ getFieldDefinition(fieldKey).label.toLowerCase() }}</option>
                            <option *ngFor="let option of getFieldDefinition(fieldKey).options" [value]="option.value">
                              {{ option.label }}
                            </option>
                          </select>
                        </div>
                        
                        <div *ngIf="getFieldDefinition(fieldKey).type === 'input'">
                          <label class="form-label">{{ getFieldDefinition(fieldKey).label }}</label>
                          <input 
                            [type]="getFieldDefinition(fieldKey).inputType || 'text'" 
                            [placeholder]="getFieldDefinition(fieldKey).placeholder" 
                            [value]="formData[fieldKey]" 
                            (input)="updateFormData(fieldKey, $event)"
                            class="form-control"
                          >
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <button 
              (click)="handlePredict()" 
              [disabled]="isLoading"
              class="btn btn-primary w-full mt-6"
            >
              <span *ngIf="isLoading" class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
              {{ isLoading ? 'Analyzing...' : 'Predict with ' + currentModel.name }}
            </button>
          </div>

          <!-- Results Section -->
          <div class="card">
            <div class="card-header">
              <h2 class="card-title flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
                Prediction Results
              </h2>
              <p class="card-description">
                {{ currentPrediction ? 'Results from ' + currentPrediction.modelName : 'AI-generated survival probability analysis' }}
              </p>
            </div>
            
            <div *ngIf="isLoading" class="space-y-4 py-8">
              <div class="text-center">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p class="text-muted-foreground">Analyzing with {{ currentModel.name }}...</p>
              </div>
            </div>
            
            <div *ngIf="!isLoading && currentPrediction" class="space-y-6">
              <div class="text-center">
                <div class="text-5xl sm:text-6xl mb-2 text-primary font-bold">
                  {{ currentPrediction.survivalProbability.toFixed(1) }}%
                </div>
                <p class="text-muted-foreground">Current Survival Probability</p>
                <span class="mt-2 px-3 py-1 rounded-full text-sm font-medium" [class]="getRiskLevelClass(currentPrediction.riskLevel)">
                  {{ currentPrediction.confidence.toFixed(1) }}% Confidence
                </span>
              </div>
              
              <div>
                <div class="flex justify-between items-center mb-2">
                  <span>Risk Level</span>
                  <span class="px-3 py-1 rounded-full text-sm font-medium" [class]="getRiskLevelClass(currentPrediction.riskLevel)">
                    {{ currentPrediction.riskLevel }}
                  </span>
                </div>
                <div class="progress h-3">
                  <div 
                    class="progress-bar" 
                    [style.width.%]="currentPrediction.survivalProbability"
                  ></div>
                </div>
              </div>
              
              <div class="medical-chart">
                <h4 class="mb-4 text-center font-medium">Survival Probability Over Time</h4>
                <div class="space-y-3">
                  <div *ngFor="let point of currentPrediction.survivalCurve" class="vital-sign">
                    <span>{{ point.timePoint }}</span>
                    <span class="vital-sign-value">{{ point.survival.toFixed(1) }}%</span>
                  </div>
                </div>
                <div class="text-center mt-3">
                  <p class="text-sm text-muted-foreground">
                    Survival rates decline over time based on {{ currentPrediction.modelName.toLowerCase() }} analysis
                  </p>
                </div>
              </div>
              
              <div>
                <h4 class="mb-3 font-medium">Key Contributing Factors ({{ currentPrediction.modelName }})</h4>
                <div class="space-y-2">
                  <div *ngFor="let factor of currentPrediction.keyFactors; let i = index" class="flex items-center gap-2">
                    <div class="w-2 h-2 bg-primary rounded-full"></div>
                    <span class="text-sm">{{ factor }}</span>
                  </div>
                </div>
              </div>
              
              <div class="disclaimer">
                <p>
                  <strong>Disclaimer:</strong> This prediction is for educational purposes only and should not replace professional medical advice. Results may vary between models based on different methodologies and data emphasis.
                </p>
              </div>
            </div>
            
            <div *ngIf="!isLoading && !currentPrediction" class="text-center py-8">
              <svg *ngIf="currentModel.icon === 'stethoscope'" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-muted-foreground mx-auto mb-4"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <svg *ngIf="currentModel.icon === 'heart'" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-muted-foreground mx-auto mb-4"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/></svg>
              <svg *ngIf="currentModel.icon === 'dna'" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-muted-foreground mx-auto mb-4"><path d="M2 12h20"/><path d="M3 2a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4l2-4 2 4h4l2-4 2 4h4a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/></svg>
              <svg *ngIf="currentModel.icon === 'users'" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-muted-foreground mx-auto mb-4"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <h3 class="mb-2 font-medium">Ready for {{ currentModel.name }} Analysis</h3>
              <p class="text-muted-foreground">
                Fill out the form and click "Predict" to see your survival probability using the {{ currentModel.name.toLowerCase() }}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [CommonModule]
})
export class AppComponent implements OnInit {
  title = 'survival-probability-predictor';
  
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
  
  modelKeys: string[] = [];
  
  selectedModel: string = 'clinical';
  openGroups: string[] = ['demographics'];
  
  formData: any = {};
  predictions: { [key: string]: PredictionResult } = {};
  isLoading: boolean = false;
  
  ngOnInit() {
    this.modelKeys = Object.keys(this.MODEL_CONFIGS);
    
    // Initialize form data
    Object.keys(this.FIELD_DEFINITIONS).forEach(field => {
      const definition = this.FIELD_DEFINITIONS[field];
      if (definition.type === 'slider' && definition.defaultValue) {
        this.formData[field] = definition.defaultValue[0];
      } else {
        this.formData[field] = '';
      }
    });
  }
  
  get currentModel(): ModelConfig {
    return this.MODEL_CONFIGS[this.selectedModel];
  }
  
  get currentPrediction(): PredictionResult | null {
    return this.predictions[this.selectedModel] || null;
  }
  
  getModelName(modelKey: string): string {
    return this.MODEL_CONFIGS[modelKey].name;
  }
  
  getModelIcon(modelKey: string): string {
    return this.MODEL_CONFIGS[modelKey].icon;
  }
  
  getFieldDefinition(fieldKey: string): FieldDefinition {
    return this.FIELD_DEFINITIONS[fieldKey];
  }
  
  selectModel(model: string) {
    this.selectedModel = model;
  }
  
  toggleGroup(groupId: string) {
    if (this.openGroups.includes(groupId)) {
      this.openGroups = this.openGroups.filter(id => id !== groupId);
    } else {
      this.openGroups.push(groupId);
    }
  }
  
  updateFormData(field: string, event: any) {
    if (event.target) {
      this.formData[field] = event.target.value;
    } else {
      this.formData[field] = event;
    }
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
  
  getKeyFactorsForModel(model: string): string[] {
    const factors: { [key: string]: string[] } = {
      clinical: ['Vital Signs', 'Medical History', 'Age'],
      lifestyle: ['Exercise Level', 'Smoking Status', 'Stress Level'],
      genetic: ['Family History', 'Genetic Markers', 'Age'],
      population: ['Socioeconomic Status', 'Access to Care', 'Education']
    };
    return factors[model] || ['Age', 'General Health', 'Risk Factors'];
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
  
  handlePredict() {
    this.isLoading = true;
    
    this.predict(this.selectedModel, this.formData).subscribe(
      (result) => {
        // Generate survival curve
        result.survivalCurve = this.generateSurvivalCurve(
          result.survivalProbability, 
          result.riskLevel
        );
        
        this.predictions[this.selectedModel] = result;
        this.isLoading = false;
      },
      (error) => {
        console.error('Prediction error:', error);
        this.isLoading = false;
      }
    );
  }
  
  getRiskLevelClass(riskLevel: 'Low' | 'Moderate' | 'High'): string {
    switch (riskLevel) {
      case 'Low':
        return 'risk-indicator risk-low';
      case 'Moderate':
        return 'risk-indicator risk-moderate';
      case 'High':
        return 'risk-indicator risk-high';
      default:
        return 'risk-indicator risk-moderate';
    }
  }
}