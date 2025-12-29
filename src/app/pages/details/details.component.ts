import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ArtworkService } from '../../data/artwork.service';
import { Artwork } from '../../data/artwork.model';

@Component({
  standalone: true,
  selector: 'app-details',
  imports: [CommonModule, RouterModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(ArtworkService);

  a: Artwork | null = null;
  selectedImage = '';

  ngOnInit(): void {
    const idStr = this.route.snapshot.paramMap.get('id');
    if (!idStr) return;

    // Make sure the list is loaded (safe even if already loaded)
    this.service.loadArtworks();

    // Find the artwork from the stream you already have
    this.service.artworks$.subscribe((list: Artwork[]) => {
      const found = list.find(x => String(x.id) === idStr) ?? null;
      this.a = found;

      if (found && found.images && found.images.length > 0) {
        // keep current selected if still valid, otherwise default to first
        if (!this.selectedImage || !found.images.includes(this.selectedImage)) {
          this.selectedImage = found.images[0];
        }
      }
    });
  }

  select(img: string): void {
    this.selectedImage = img;
  }
}
