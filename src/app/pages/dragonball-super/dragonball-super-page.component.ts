import { Component, inject } from "@angular/core";
import { CharacterListComponent } from "../../components/dragonball/character-list/character-list.component";
import { CharacterAddComponent } from "../../components/dragonball/chatacter-add/character-add.component";
import { DragonBallService } from "../../services/dragonball.service";

interface Character {
  id: number;
  name: string;
  power: number;
}


@Component({
  templateUrl: './dragonball-super-page.component.html',
  imports: [CharacterListComponent, CharacterAddComponent],
})

export class DragonBallSuperPageComponent {
  public dragonballService = inject(DragonBallService);
}


