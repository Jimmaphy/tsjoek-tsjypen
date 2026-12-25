import { Component } from '@angular/core';
import { UserInput } from '../user-input/user-input';
import { Word } from '../word/word';

@Component({
  imports: [UserInput, Word],
  selector: 'app-game',
  styleUrl: './game.css',
  templateUrl: './game.html',
})

export class Game {
  currentWord = { id: 0, text: 'Sliedrecht Baanhoek' };
}
