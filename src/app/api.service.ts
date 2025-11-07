// Import HTTP-related classes for making API requests
import { HttpClient, HttpHeaders } from '@angular/common/http';
// Import Injectable decorator to mark this class as a service
import { Injectable } from '@angular/core';
// Import RxJS operators and types for handling asynchronous operations
import { catchError, map, Observable, retry, tap, throwError } from 'rxjs';
// Import User interface that defines the shape of user data
import { User } from './user';

// Decorator to mark this class as injectable service at root level (singleton)
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Base URL for the JSON placeholder API
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  // Inject HttpClient service for making HTTP requests
  constructor(private http: HttpClient) { 
    console.log('ApiService initialized');

  }

  // Method to fetch all users
  // Returns an Observable of User array
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl)
      .pipe(
        // Log the fetched data for debugging
        tap(data => console.log('Fetched users:', data)),
        // Retry failed requests up to 2 times
        retry(2),
        // Handle any errors that occur
        catchError(this.handleError)
      );
  }

  // Method to fetch a single user by ID
  // Takes user ID as parameter and returns Observable of single User
  getUserById(id: number): Observable<User> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<User>(url)
      .pipe(
        // Transform the response: convert name to uppercase
        map(user => ({ ...user, name: user.name.toUpperCase() })),
        // Handle any errors
        catchError(this.handleError)
      );
  }

  // Method to create a new user
  // Takes user object as parameter and returns Observable of created User
  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user, {
      // Set headers for JSON content
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    }).pipe(
      // Log the newly created user
      tap(newUser => console.log('Created user:', newUser)),
      // Handle any errors
      catchError(this.handleError)
    );
  }

  // Private method to handle errors from HTTP requests
  // Takes error object and returns an Observable of Error
  private handleError(error: any) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      // Handle client-side errors (e.g., network issues)
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Handle server-side errors (e.g., 404, 500)
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    // Log error to console
    console.error(errorMessage);
    // Return throwError observable with formatted error message
    return throwError(() => new Error(errorMessage));
  }
}