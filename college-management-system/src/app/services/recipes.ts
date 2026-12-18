import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable ({
  providedIn:"root"
})

export class Recipes {
  constructor(private http:HttpClient) {}

  getRecipes() {
    return this.http.get("https://dummyjson.com/recipes")
  }
}
