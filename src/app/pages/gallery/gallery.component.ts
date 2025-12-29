import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ArtworkService } from '../../data/artwork.service';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-gallery',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent implements OnInit {
  private service = inject(ArtworkService);

  artworks: any[] = [];
  search = '';
  category = 'all';

  ngOnInit() {
    this.service.loadArtworks();
    this.service.artworks$.subscribe(a => this.artworks = a);
  }

  get filtered() {
    return this.artworks.filter(a =>
      (this.category === 'all' || a.category === this.category) &&
      (a.title.toLowerCase().includes(this.search.toLowerCase()) ||
       a.artist.toLowerCase().includes(this.search.toLowerCase()))
    );
  }

  get categories() {
    return ['all', ...new Set(this.artworks.map(a => a.category))];
  }
}
