import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Artwork } from './artwork.model';

@Injectable({ providedIn: 'root' })
export class ArtworkService {
  private readonly apiUrl = 'http://localhost:3000/artworks';

  private readonly artworksSubject = new BehaviorSubject<Artwork[]>([]);
  readonly artworks$ = this.artworksSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadArtworks(): void {
    this.http.get<Artwork[]>(this.apiUrl).subscribe({
      next: (data) => this.artworksSubject.next(data),
      error: (err) => console.error('loadArtworks error', err)
    });
  }

  getArtwork(id: number): Observable<Artwork> {
    return this.http.get<Artwork>(`${this.apiUrl}/${id}`);
  }

  createArtwork(art: Artwork): Observable<Artwork> {
    return this.http.post<Artwork>(this.apiUrl, art);
  }

  updateArtwork(id: number, art: Artwork): Observable<Artwork> {
    return this.http.put<Artwork>(`${this.apiUrl}/${id}`, art);
  }

  deleteArtwork(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
