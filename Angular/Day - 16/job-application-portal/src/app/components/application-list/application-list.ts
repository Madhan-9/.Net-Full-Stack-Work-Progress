import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ApplicationService } from '../../services/application';
import { JobApplication } from '../../models/application';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './application-list.html',
  styleUrl: './application-list.css'
})
export class ApplicationList implements OnInit {

  applications: JobApplication[] = [];

  searchControl = new FormControl('');

  roleControl = new FormControl('');

  constructor(
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {

    this.loadApplications();

  }

  loadApplications(): void {

    this.applications =
      this.applicationService.getAllApplications();

  }

  get filteredApplications(): JobApplication[] {

    const search = (this.searchControl.value || '').toLowerCase();

    const role = this.roleControl.value || '';

    return this.applications.filter(application => {

      const matchesName =
        application.personalInformation.fullName
          .toLowerCase()
          .includes(search);

      const matchesRole =
        role === '' ||
        application.professionalInformation.jobRole === role;

      return matchesName && matchesRole;

    });

  }

  get availableRoles(): string[] {

    return [
      ...new Set(
        this.applications.map(
          application => application.professionalInformation.jobRole
        )
      )
    ];

  }

  deleteApplication(id: number): void {

    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (confirmed) {

      this.applicationService.deleteApplication(id);

      this.loadApplications();

    }

  }

}
