import { Injectable } from '@angular/core';
import { JobApplication } from '../models/application';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  private applications: JobApplication[] = [];
  private nextId = 1;

  addApplication(application: Omit<JobApplication, 'id'>): void {

    const newApplication: JobApplication = {
      ...application,
      id: this.nextId++
    };

    this.applications.push(newApplication);
  }

  getAllApplications(): JobApplication[] {

    return [...this.applications];

  }

  getApplicationById(id: number): JobApplication | undefined {

    return this.applications.find(
      application => application.id === id
    );

  }

  deleteApplication(id: number): void {

    this.applications = this.applications.filter(
      application => application.id !== id
    );

  }

}
