import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'skillList',
  standalone: true
})
export class SkillListPipe implements PipeTransform {

  transform(skills: { skillName: string }[]): string {

    if (!skills || skills.length === 0) {
      return 'No skills added';
    }

    return skills
      .map(skill => skill.skillName)
      .join(', ');

  }

}
