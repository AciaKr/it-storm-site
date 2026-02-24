import {Injectable, ViewContainerRef} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {ModalComponent} from '../components/modal/modal.component';
import {ModalData} from "../../../types/modal.type";


@Injectable({providedIn: 'root'})
export class ModalService {

  constructor(private dialog: MatDialog) {
  }

  open(data: ModalData) {
    return this.dialog.open(ModalComponent, {
      data,
      autoFocus: true,
      restoreFocus: false,
      disableClose: false,
      hasBackdrop: true,
      role: 'dialog'
    });
  }

  closeAll(): void {
    this.dialog.closeAll();
  }
}
