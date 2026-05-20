import { Injectable } from '@angular/core';

export interface ExpiryThresholdRequest {
  batchId: string;
  thresholdDays: number;
  baseDiscountPercent: number;
  maxDiscountPercent: number;
}

export interface ExpiryThresholdRecord {
  thresholdId: number;
  batchId: string;
  thresholdDays: number;
  baseDiscountPercent: number;
  maxDiscountPercent: number;
}

@Injectable({ providedIn: 'root' })
export class ExpiryThresholdService {
  async setThreshold(request: ExpiryThresholdRequest): Promise<void> {
    const response = await fetch('/api/expiry/set-threshold', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(await this.errorMessage(response, 'Unable to save expiry threshold.'));
    }
  }

  async getAllProducts(): Promise<ExpiryThresholdRecord[]> {
    const response = await fetch('/api/expiry/all');
    if (!response.ok) {
      throw new Error(await this.errorMessage(response, 'Unable to load expiry thresholds.'));
    }
    return response.json();
  }

  async getNearExpiry(days: number): Promise<ExpiryThresholdRecord[]> {
    const response = await fetch(`/api/expiry/near-expiry/${days}`);
    if (!response.ok) {
      throw new Error(await this.errorMessage(response, 'Unable to load near-expiry thresholds.'));
    }
    return response.json();
  }

  async deleteExpiry(thresholdId: number): Promise<void> {
    const response = await fetch(`/api/expiry/${thresholdId}`, { method: 'DELETE' });
    if (!response.ok) {
      throw new Error(await this.errorMessage(response, 'Unable to delete expiry threshold.'));
    }
  }

  private async errorMessage(response: Response, fallback: string): Promise<string> {
    try {
      return (await response.text()) || fallback;
    } catch {
      return fallback;
    }
  }
}
