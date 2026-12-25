import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ApplicationService } from '../../services/application';
import { JobApplication } from '../../models/application';

import {
  nameValidator,
  emailDomainValidator,
  passwordStrengthValidator,
  passwordMatchValidator,
  minimumAgeValidator,
  usernameValidator
} from '../../validators/custom-validators';

@Component({
  selector: 'app-job-application-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './job-application-form.html',
  styleUrl: './job-application-form.css'
})
export class JobApplicationForm implements OnInit {

  applicationForm: FormGroup;

  successMessage = '';
  errorMessage = '';

  currentYear = new Date().getFullYear();

  qualifications = [
    'B.Tech',
    'B.E',
    'B.Sc',
    'BCA',
    'MCA',
    'M.Tech',
    'MBA'
  ];

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  proficiencyLevels = [
    'Beginner',
    'Intermediate',
    'Advanced'
  ];

  noticePeriods = [
    'Immediate',
    '15 Days',
    '30 Days',
    '60 Days',
    '90 Days'
  ];

  allowedDomains = [
    'gmail.com',
    'outlook.com',
    'yahoo.com'
  ];

  constructor(
    private fb: FormBuilder,
    private applicationService: ApplicationService
  ) {

    this.applicationForm = this.fb.group({

      // SECTION A: PERSONAL INFORMATION
      personalInformation: this.fb.group({

        fullName: [
          '',
          [
            Validators.required,
            Validators.minLength(3),
            nameValidator()
          ]
        ],

        email: [
          '',
          [
            Validators.required,
            Validators.email,
            emailDomainValidator(this.allowedDomains)
          ]
        ],

        phone: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[0-9]{10}$/),
            Validators.maxLength(10)
          ]
        ],

        dateOfBirth: [
          '',
          [
            Validators.required,
            minimumAgeValidator(18)
          ]
        ],

        gender: ['', Validators.required],

        address: [
          '',
          [
            Validators.required,
            Validators.minLength(10)
          ]
        ],

        city: ['', Validators.required],

        pinCode: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[0-9]{6}$/),
            Validators.maxLength(6)
          ]
        ]

      }),

      // SECTION B: EDUCATIONAL INFORMATION
      educationalInformation: this.fb.group({

        qualification: ['', Validators.required],

        specialization: ['', Validators.required],

        collegeName: ['', Validators.required],

        graduationYear: [
          '',
          [
            Validators.required,
            Validators.min(1950),
            Validators.max(this.currentYear)
          ]
        ],

        percentage: [
          '',
          [
            Validators.required,
            Validators.min(0),
            Validators.max(100)
          ]
        ]

      }),

      // SECTION C: PROFESSIONAL INFORMATION
      professionalInformation: this.fb.group({

        jobRole: ['', Validators.required],

        experienceType: ['Fresher', Validators.required],

        yearsOfExperience: [null],

        previousCompany: [''],

        expectedSalary: [
          '',
          [
            Validators.required,
            Validators.min(15000)
          ]
        ],

        preferredLocation: ['', Validators.required],

        noticePeriod: ['']

      }),

      // DYNAMIC TECHNICAL SKILLS
      skills: this.fb.array(
        [this.createSkill()],
        { validators: [this.duplicateSkillsValidator()] }
      ),

      // DYNAMIC PROJECTS
      projects: this.fb.array([]),

      // SECTION D: ACCOUNT INFORMATION
      accountInformation: this.fb.group({

        username: [
          '',
          [
            Validators.required,
            Validators.minLength(5),
            usernameValidator()
          ]
        ],

        password: [
          '',
          [
            Validators.required,
            passwordStrengthValidator()
          ]
        ],

        confirmPassword: [
          '',
          Validators.required
        ],

        terms: [
          false,
          Validators.requiredTrue
        ]

      }, {
        validators: [passwordMatchValidator()]
      })

    });

  }

  ngOnInit(): void {

    this.applicationForm
      .get('professionalInformation.experienceType')
      ?.valueChanges
      .subscribe((value: string) => {

        this.updateExperienceValidators(value);

      });

    this.updateExperienceValidators('Fresher');

  }

  // GET PERSONAL INFORMATION GROUP
  get personalInformation(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  // GET EDUCATIONAL INFORMATION GROUP
  get educationalInformation(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  // GET PROFESSIONAL INFORMATION GROUP
  get professionalInformation(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  // GET ACCOUNT INFORMATION GROUP
  get accountInformation(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  // GET SKILLS FORM ARRAY
  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  // GET PROJECTS FORM ARRAY
  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  // CREATE ONE SKILL FORM GROUP
  createSkill(): FormGroup {

    return this.fb.group({

      skillName: ['', Validators.required],

      proficiency: ['', Validators.required]

    });

  }

  // CREATE ONE PROJECT FORM GROUP
  createProject(): FormGroup {

    return this.fb.group({

      projectTitle: ['', Validators.required],

      technologiesUsed: ['', Validators.required],

      description: [
        '',
        [
          Validators.required,
          Validators.minLength(20)
        ]
      ],

      githubUrl: [
        '',
        [
          Validators.pattern(
            /^$|^https?:\/\/(www\.)?github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/
          )
        ]
      ]

    });

  }

  // ADD SKILL
  addSkill(): void {

    if (this.skills.length < 10) {

      this.skills.push(this.createSkill());

    }

  }

  // REMOVE SKILL
  removeSkill(index: number): void {

    if (this.skills.length > 1) {

      this.skills.removeAt(index);

    }

  }

  // ADD PROJECT
  addProject(): void {

    this.projects.push(this.createProject());

  }

  // REMOVE PROJECT
  removeProject(index: number): void {

    this.projects.removeAt(index);

  }

  // PREVENT DUPLICATE SKILL NAMES
  duplicateSkillsValidator() {

    return (control: AbstractControl) => {

      const skills = control as FormArray;

      const names = skills.controls.map(skill =>
        skill.get('skillName')?.value?.trim().toLowerCase()
      ).filter(Boolean);

      const hasDuplicates = names.some(
        (name, index) => names.indexOf(name) !== index
      );

      return hasDuplicates
        ? { duplicateSkills: true }
        : null;

    };

  }

  // CONDITIONAL VALIDATION
  updateExperienceValidators(type: string): void {

    const years = this.professionalInformation.get('yearsOfExperience');

    const company = this.professionalInformation.get('previousCompany');

    const notice = this.professionalInformation.get('noticePeriod');

    if (type === 'Experienced') {

      company?.setValidators([
        Validators.required
      ]);

      years?.setValidators([
        Validators.required,
        Validators.min(1)
      ]);

      notice?.setValidators([
        Validators.required
      ]);

    } else {

      company?.clearValidators();

      years?.clearValidators();

      notice?.clearValidators();

      company?.reset('');

      years?.reset(null);

      notice?.reset('');

    }

    company?.updateValueAndValidity();

    years?.updateValueAndValidity();

    notice?.updateValueAndValidity();

  }

  // HELPER FOR DISPLAYING VALIDATION ERRORS
  isInvalid(group: FormGroup, field: string): boolean {

    const control = group.get(field);

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);

  }

  // SAMPLE DATA FOR setValue()
  fillSampleApplication(): void {

    this.applicationForm.setValue({

      personalInformation: {
        fullName: 'Madhan Kumar',
        email: 'madhan@gmail.com',
        phone: '9876543210',
        dateOfBirth: '2002-05-15',
        gender: 'Male',
        address: '12 Main Road, Near Bus Stand',
        city: 'Guntur',
        pinCode: '522001'
      },

      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Information Technology',
        collegeName: 'Seshadri Rao Gudlavalleru Engineering College',
        graduationYear: this.currentYear,
        percentage: 90
      },

      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Fresher',
        yearsOfExperience: null,
        previousCompany: '',
        expectedSalary: 25000,
        preferredLocation: 'Hyderabad',
        noticePeriod: ''
      },

      skills: [
        {
          skillName: 'Java',
          proficiency: 'Advanced'
        }
      ],

      projects: [],

      accountInformation: {
        username: 'madhan_01',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        terms: true
      }

    });

    this.successMessage = '';
    this.errorMessage = '';

    this.updateExperienceValidators('Fresher');

  }

  // SAMPLE DATA FOR patchValue()
  updateSamplePersonalInformation(): void {

    this.applicationForm.patchValue({

      personalInformation: {
        fullName: 'Madhan Kumar',
        city: 'Hyderabad',
        pinCode: '500001'
      }

    });

  }

  // GET ALL VALUES INCLUDING DISABLED CONTROLS
  showFormValues(): void {

    console.log(
      'Complete Form Values:',
      this.applicationForm.getRawValue()
    );

  }

  // RESET FORM
  resetForm(): void {

    this.applicationForm.reset({

      professionalInformation: {
        experienceType: 'Fresher'
      },

      accountInformation: {
        terms: false
      }

    });

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.updateExperienceValidators('Fresher');

    this.successMessage = '';
    this.errorMessage = '';

  }

  // SUBMIT APPLICATION
  submitApplication(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (this.applicationForm.invalid) {

      this.applicationForm.markAllAsTouched();

      this.errorMessage =
        'Please correct all validation errors before submitting.';

      return;

    }

    const formData = this.applicationForm.getRawValue();

    // Do not store password or confirm password
    const application: Omit<JobApplication, 'id'> = {

      personalInformation: formData.personalInformation,

      educationalInformation: formData.educationalInformation,

      professionalInformation: formData.professionalInformation,

      skills: formData.skills,

      projects: formData.projects,

      accountInformation: {
        username: formData.accountInformation.username
      }

    };

    this.applicationService.addApplication(application);

    this.successMessage =
      'Your job application has been submitted successfully!';

    this.resetForm();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  }

}
