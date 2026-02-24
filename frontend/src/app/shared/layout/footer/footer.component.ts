import { Component } from '@angular/core';

import {ModalService} from "../../services/modal.service";
import {TypeType} from "../../../../types/type.type";

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {

  type: TypeType = TypeType.consultation;

  constructor(private modalService: ModalService) {
  }

  openModalConsultation(event: MouseEvent): void {
    (event.target as HTMLElement).blur();

    this.modalService.open({
      type: this.type
    });
  }
}
