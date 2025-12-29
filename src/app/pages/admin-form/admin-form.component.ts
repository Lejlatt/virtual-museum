import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ArtworkService } from '../../data/artwork.service';
import { Artwork } from '../../data/artwork.model';

@Component({
  selector: 'app-admin-form',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './admin-form.component.html',
  styleUrl: './admin-form.component.css'
})
export class AdminFormComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(ArtworkService);

  isEdit = false;
  id?: number;

  form: Artwork = {
    id: 0,
    title: '',
    artist: '',
    year: 0,
    category: '',
    tags: [],
    description: '',
    images: []
  };

  tagsText = '';
  imagesText = '';

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.id = Number(idParam);

      this.service.getArtwork(this.id).subscribe((a) => {
        this.form = a;
        this.tagsText = (a.tags ?? []).join(', ');
        this.imagesText = (a.images ?? []).join('\n');
      });
    }
  }

  save() {
    // Convert text fields into arrays
    this.form.tags = this.tagsText
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    this.form.images = this.imagesText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    if (this.isEdit && this.id != null) {
      this.service.updateArtwork(this.id, this.form).subscribe(() => {
        this.router.navigateByUrl('/admin');
      });
    } else {
      const payload = { ...this.form };
      // Let json-server assign id
      delete (payload as any).id;

      this.service.createArtwork(payload as any).subscribe(() => {
        this.router.navigateByUrl('/admin');
      });
    }
  }
}
