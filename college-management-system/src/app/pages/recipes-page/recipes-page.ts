import { Component,OnInit,inject} from '@angular/core';
import { Recipes } from '../../services/recipes';

@Component({
  selector: 'app-recipes-page',
  imports: [],
  templateUrl: './recipes-page.html',
  styleUrl: './recipes-page.css',
})
export class RecipesPage implements OnInit {

  private recipes = inject(Recipes);
  ngOnInit() {
    this.recipes.getRecipes().subscribe ({
      next:(res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      }
    })

  }
}
