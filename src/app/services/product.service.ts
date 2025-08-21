import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment'; //environment file import here
import { HttpClient } from '@angular/common/http'; //module imported here
import { Product } from '../model/product.model';//Model file here
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiurl= environment.apiurl + '/products'
  constructor( private http:HttpClient) {
    
  }
  getProducts(): Observable<Product[]>{
    return this.http.get<Product[]>(this.apiurl);
  }
}

