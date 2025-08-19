import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { API_KEY, API_URL } from "../../shared/api-url-constants";

@Injectable({
    providedIn:'root'
})
export class HomeApi{
    http = inject(HttpClient);
    

    getTopNews(country: string){
        return this.http.get(`${API_URL}top-headlines?country=${country}&apiKey=${API_KEY}`)
    }

}