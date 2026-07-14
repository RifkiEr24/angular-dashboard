import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AbstractApiService } from '@core/interceptors/jsonrpc';

export interface ApiEnvelope<T> {
  status: boolean;
  message: string;
  data: T;
  errors: unknown;
}

export interface UserProfile {
  peopleName?: string;
  peopleUsername?: string;
  name?: string;
  username?: string;
  nip?: string;
  imageProfile?: string;
  [key: string]: unknown;
}

@Injectable({
  providedIn: 'root'
})
export class UserService extends AbstractApiService<any> {

  constructor(
    http: HttpClient
  ) {
    super(http, '');
  }


  get_user(endpoint?: string): Promise<ApiEnvelope<UserProfile>> {
    return this.get(
      endpoint ? endpoint : '/users'
    );
  }



}
