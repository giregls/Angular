import { Component } from '@angular/core';
import { Carrousel } from '../carrousel/carrousel';
import { LinkProg } from '../link-prog/link-prog';
import { LinkHistoire } from '../link-histoire/link-histoire';

@Component({
  selector: 'app-index',
  imports: [Carrousel, LinkProg, LinkHistoire],
  templateUrl: './index.html',
  styleUrl: './index.scss',
})
export class Homepage_Index {

}
