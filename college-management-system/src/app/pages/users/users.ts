import { Component ,OnInit} from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  allUsers:{ users:any[] } = { users:[] };
  constructor(private http:HttpClient) { }
  ngOnInit(): void {
    this.getUsers()
  }

  getUsers() {
    this.http.get<any>('https://dummyjson.com/users').subscribe({
      next:(response) => {
        this.allUsers = response;
        console.log(this.allUsers.users);
      },
      error:(err) => {
        console.error(err)
      },
      complete:() => {
        console.log("Get api executed");
      }
    })
  }
}
