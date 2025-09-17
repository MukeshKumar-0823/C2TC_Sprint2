import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OwnerService {
  API = "http://localhost:8081/api/owners";   // ✅ match backend mapping

  constructor(private http: HttpClient) { }

  public registerOwner(ownerData: any) {
    return this.http.post(this.API, ownerData);   // POST /api/owners
  }

  public getOwners() {
    return this.http.get(this.API);               // GET /api/owners
  }

  public deleteOwner(ownerId: any) {
    return this.http.delete(`${this.API}/${ownerId}`);   // DELETE /api/owners/{id}
  }

  public updateOwner(owner: any) {
    return this.http.put(`${this.API}/${owner.ownerid}`, owner);   // PUT /api/owners/{id}
  }
}
