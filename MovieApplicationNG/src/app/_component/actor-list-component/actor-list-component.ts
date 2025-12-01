import { Component, OnInit, AfterViewInit } from '@angular/core';
import { DatePipe, NgForOf, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Actor } from '../../_model/actor';
import { ActorClient } from '../../_service/actor-client/actor-client';
import { AuthService } from '../../_service/auth/auth';
import { HttpErrorResponse } from '@angular/common/http';

declare const bootstrap: any;

@Component({
  selector: 'app-actors',
  standalone: true,
  imports: [DatePipe, FormsModule, NgForOf, NgIf],
  providers: [DatePipe],
  templateUrl: './actor-list-component.html',
  styleUrls: ['./actor-list-component.scss']
})
export class ActorListComponent implements OnInit, AfterViewInit {

  actors: Actor[] = [];

  selectedActor!: Actor & { birthDateStr?: string };
  editing = false;

  newActor = {
    id: '',
    name: '',
    birthDateStr: '',
    gender: 0,
    profilePath: '',
    biography: ''
  };


  private createModal: any;
  private editModal: any;

  constructor(
    private actorService: ActorClient,
    private auth: AuthService,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.loadActors();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      const createEl = document.getElementById('createModal');
      const editEl = document.getElementById('editModal');

      if (createEl) this.createModal = new bootstrap.Modal(createEl);
      if (editEl) this.editModal = new bootstrap.Modal(editEl);
    }, 0);
  }

  loadActors(): void {
    this.actorService.getAll().subscribe({
      next: (actors: Actor[]) => {
        this.actors = actors;
      },
      error: () => {
        alert('Failed to load actors.');
      }
    });
  }

  isAdmin(): boolean {
    return this.auth.isAdmin();
  }

  isIdTaken(): boolean {
    return this.actors.some(a => a.id?.toString() === this.newActor.id.toString());
  }


  openEdit(actor: Actor) {
    this.selectedActor = {
      ...actor,
      birthDateStr: actor.birthday
        ? this.datePipe.transform(new Date(actor.birthday), 'yyyy-MM-dd') || ''
        : ''
    };

    this.editModal?.show();
  }

  saveActor() {
    if (!this.selectedActor) return;

    const payload: Actor = {
      ...this.selectedActor,
      birthday: this.selectedActor.birthDateStr
        ? new Date(this.selectedActor.birthDateStr)
        : null
    };

    this.actorService.update(payload).subscribe({
      next: () => {
        this.editModal?.hide();
        this.loadActors();
      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
        alert('Failed to save actor.');
      }
    });
  }


  deleteActor(id: number) {
    if (!confirm('Delete actor permanently?')) return;

    this.actorService.delete(id).subscribe({
      next: () => this.loadActors(),
      error: () => alert('Delete failed.')
    });
  }

  openCreate() {
    this.newActor = {
      id: '',
      name: '',
      birthDateStr: '',
      gender: 0,
      profilePath: '',
      biography: ''
    };

    this.createModal?.show();
  }

  createActor() {
    if (this.isIdTaken()) {
      alert("ID must be unique!");
      return;
    }

    const payload = {
      id: Number(this.newActor.id),
      name: this.newActor.name,
      birthday: this.newActor.birthDateStr ? new Date(this.newActor.birthDateStr) : null,
      gender: this.newActor.gender,
      profilePath: this.newActor.profilePath,
      biography: this.newActor.biography
    };

    this.actorService.create(payload).subscribe({
      next: () => {
        this.createModal?.hide();
        this.loadActors();
        alert("Actor created successfully!");
      },
      error: () => alert('Failed to create actor.')
    });
  }



}
