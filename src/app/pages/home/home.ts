import { Component, inject, OnInit } from "@angular/core";
import { HomeApi } from "./home-api";
import { CommonModule } from "@angular/common";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
    selector:'app-home',
    imports:[CommonModule, FormsModule],
    template:`
    <div class="px-3">
        <h1 class="text-center text-blue-700 font-bold text-4xl my-6">TopHeading</h1>
        
        
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9">
                @for (news of topheadingDisplay; track news.id) {
                    
                   <div class="cart outline outline-gray-400 shadow-2xl p-3 rounded-md mb-4">
                     <h1 class="mb-3 text-lg">{{news.title}}</h1>
                     <div class="mb-3">
                        <img
                        [src]="news.urlToImage"
                        alt="News Image"
                        class="w-full h-48 object-cover rounded"
                        />
                    </div>
                    <p>{{news.description}}</p>
                    <div class="mt-5">
                         <a href="{{ news.url }}" target="_blank" class="px-4 py-3 bg-amber-600 ">Read more</a>
                    </div>
                   </div>
                   
                    
                }
            </div>
        </div>
   
    `
})
export class Home implements OnInit{
    homeApi = inject(HomeApi);
     topheadingDisplay: any = [];
     country: string ='US';


  ngOnInit() {
    this.getTopNews();
  }

     getTopNews(){
        this.homeApi.getTopNews(this.country).subscribe({
            next:(res: any) => {
                this.topheadingDisplay = res.articles;
                console.log(res);
            }, error(err) {
                console.log(err);
            },
        })
     }

}