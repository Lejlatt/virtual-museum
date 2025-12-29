import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ArtworkService } from '../../data/artwork.service';
import { Artwork } from '../../data/artwork.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  private service = inject(ArtworkService);
  artworks: Artwork[] = [];

  ngOnInit(): void {
    this.service.loadArtworks();
    this.service.artworks$.subscribe(list => (this.artworks = list));
  }
delete(id: any) {
  const numId = Number(id);
  if (!confirm('Delete this artwork?')) return;

  this.service.deleteArtwork(numId).subscribe({
    next: () => this.service.loadArtworks(),
    error: (err) => console.error(err)
  });
}

  
}
