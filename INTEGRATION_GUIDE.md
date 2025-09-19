# Survival Probability Prediction App Integration Guide

This guide provides detailed instructions for integrating the Angular-based Survival Probability Prediction application with a backend API. The guide covers data model updates, service layer implementation, API integration, and deployment considerations.

## Table of Contents
1. [Overview](#overview)
2. [Backend API Integration](#backend-api-integration)
3. [Data Model Updates](#data-model-updates)
4. [Service Layer Implementation](#service-layer-implementation)
5. [Environment Configuration](#environment-configuration)
6. [Testing](#testing)
7. [Deployment](#deployment)

## Overview

The Survival Probability Prediction application is built with Angular and provides a user interface for predicting patient survival probabilities using four different AI models:
- Clinical Model
- Lifestyle Model
- Genetic Model
- Population Model

This guide will walk you through the process of connecting this frontend application to your backend services.

## Backend API Integration

### API Endpoints

The application expects the following API endpoints to be available:

1. **Prediction Endpoint**
   - URL: `/api/predict`
   - Method: `POST`
   - Request Body: Patient data and model selection
   - Response: Prediction results including survival probability, confidence, risk level, and key factors

2. **Model Configuration Endpoint** (Optional)
   - URL: `/api/models`
   - Method: `GET`
   - Response: Configuration data for all models

3. **Field Definitions Endpoint** (Optional)
   - URL: `/api/fields`
   - Method: `GET`
   - Response: Definitions for all input fields

### Authentication

If your backend requires authentication, you'll need to:
1. Implement an authentication service
2. Add authentication headers to API requests
3. Handle token refresh if applicable

Example implementation:
```typescript
// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  getToken(): string | null {
    if (!this.token) {
      this.token = localStorage.getItem('auth_token');
    }
    return this.token;
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return token ? new HttpHeaders().set('Authorization', `Bearer ${token}`) : new HttpHeaders();
  }
}
```

## Data Model Updates

### PredictionResult Interface

Update the PredictionResult interface to match your backend response:

```typescript
// src/app/models/prediction.model.ts
export interface PredictionResult {
  model: string;
  modelName: string;
  survivalProbability: number;
  confidence: number;
  riskLevel: 'Low' | 'Moderate' | 'High';
  keyFactors: string[];
  survivalCurve: SurvivalDataPoint[];
  // Add any additional fields returned by your backend
  patientId?: string;
  timestamp?: string;
  notes?: string;
}
```

### Request Payload

Define the structure for API requests:

```typescript
// src/app/models/prediction-request.model.ts
export interface PredictionRequest {
  model: string;
  patientData: {
    [key: string]: any;
  };
}
```

## Service Layer Implementation

### Updating the Prediction Service

Replace the mock implementation with real API calls:

```typescript
// src/app/services/prediction.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PredictionRequest } from '../models/prediction-request.model';
import { PredictionResult } from '../models/prediction.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PredictionService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  predict(model: string, formData: any): Observable<PredictionResult> {
    const request: PredictionRequest = {
      model: model,
      patientData: formData
    };

    return this.http.post<PredictionResult>(
      `${this.apiUrl}/predict`,
      request
    );
  }

  getModelConfigs(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/models`);
  }

  getFieldDefinitions(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/fields`);
  }
}
```

### Error Handling

Implement proper error handling in your service:

```typescript
// src/app/services/prediction.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PredictionService {
  // ... existing code ...

  predict(model: string, formData: any): Observable<PredictionResult> {
    const request: PredictionRequest = {
      model: model,
      patientData: formData
    };

    return this.http.post<PredictionResult>(
      `${this.apiUrl}/predict`,
      request
    ).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      // Client-side errors
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side errors
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    return throwError(errorMessage);
  }
}
```

## Environment Configuration

### Environment Files

Update your environment files to include API URLs:

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};

// src/environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com/api'
};
```

### CORS Configuration

Ensure your backend is configured to accept requests from your frontend domain:

```javascript
// Example Express.js CORS configuration
const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:4200', 'https://yourdomain.com'],
  credentials: true
}));
```

## Testing

### Unit Testing Services

Create unit tests for your updated services:

```typescript
// src/app/services/prediction.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PredictionService } from './prediction.service';

describe('PredictionService', () => {
  let service: PredictionService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PredictionService]
    });
    service = TestBed.inject(PredictionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should send prediction request', () => {
    const mockResponse = {
      model: 'clinical',
      modelName: 'Clinical Model',
      survivalProbability: 85.5,
      confidence: 92.3,
      riskLevel: 'Low',
      keyFactors: ['Vital Signs', 'Age'],
      survivalCurve: []
    };

    service.predict('clinical', { age: 45 }).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service['apiUrl']}/predict`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });
});
```

### Integration Testing

Test the integration between components and services:

```typescript
// src/app/app.component.spec.ts
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AppComponent } from './app.component';
import { PredictionService } from './services/prediction.service';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let predictionService: PredictionService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [AppComponent],
      providers: [PredictionService]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    predictionService = TestBed.inject(PredictionService);
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  // Add more integration tests as needed
});
```

## Deployment

### Docker Configuration

Update the Docker configuration to work with backend services:

```dockerfile
# Dockerfile
FROM node:18-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist/survival-predictor/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose

Create a docker-compose file that includes both frontend and backend:

```yaml
# docker-compose.yml
version: '3.8'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "80:80"
    environment:
      - API_URL=http://backend:3000/api
    depends_on:
      - backend

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://user:password@db:5432/survival_db
    depends_on:
      - db

  db:
    image: postgres:13
    environment:
      POSTGRES_DB: survival_db
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### Production Environment Variables

Set up environment variables for production:

```bash
# .env.production
API_URL=https://api.yourdomain.com
NODE_ENV=production
```

### CI/CD Pipeline

Example GitHub Actions workflow:

```yaml
# .github/workflows/deploy.yml
name: Deploy Survival Predictor

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm run test:ci
      
    - name: Build
      run: npm run build --prod
      
    - name: Deploy to server
      run: |
        # Add your deployment commands here
        # Example: scp -r dist/ user@server:/var/www/html
```

## Conclusion

This guide provides a comprehensive approach to integrating the Survival Probability Prediction application with a backend API. Key points to remember:

1. Update data models to match your API responses
2. Implement proper error handling
3. Configure environment variables for different deployment scenarios
4. Test thoroughly at both unit and integration levels
5. Use Docker for consistent deployment across environments

For any issues during integration, check browser developer tools for network errors and ensure CORS is properly configured on your backend.