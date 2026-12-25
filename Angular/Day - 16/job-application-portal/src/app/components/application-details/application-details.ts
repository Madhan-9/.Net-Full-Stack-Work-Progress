import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { ApplicationService } from '../../services/application';
import { JobApplication } from '../../models/application';
import { SkillListPipe } from '../../pipes/skill-list-pipe-pipe';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    SkillListPipe
  ],
  templateUrl: './application-details.html',
  styleUrl: './application-details.css'
})
export class ApplicationDetails implements OnInit {

  application?: JobApplication;

  constructor(
    private route: ActivatedRoute,
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const id = Number(params.get('id'));

      this.application =
        this.applicationService.getApplicationById(id);

    });

  }

}
