import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-word',
  styleUrl: './word.css',
  templateUrl: './word.html',
})

export class Word {
  @Input({ required: true }) word!: string;
}
