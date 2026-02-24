import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {MatSnackBar} from "@angular/material/snack-bar";
import {HttpErrorResponse} from "@angular/common/http";

import {ModalData} from "../../../../types/modal.type";
import {ServiceType} from "../../../../types/service.type";
import {SERVICE_DATA} from "../../../../data/service.data";
import {RequestService} from "../../services/request.service";
import {RequestType} from "../../../../types/request.type";
import {DefaultResponseType} from "../../../../types/default-response.type";


@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent implements OnInit {

  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/^[А-ЯЁ][а-яё]+(?:\s+[А-ЯЁ][а-яё]+)*$/)]],
    phone: ['', [Validators.required, Validators.pattern(/^(\+7 )?\d{3} \d{3}-\d{2}-\d{2}$/)]],
  });

  title: string = '';
  buttonText: string = '';
  services: ServiceType[] = SERVICE_DATA;
  showServiceSelect: boolean = false;
  isSubmitted: boolean = false;
  isErrorRequest: boolean = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ModalData,
    private dialogRef: MatDialogRef<ModalComponent>,
    private fb: FormBuilder,
    private requestService: RequestService,
    private _snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.configureUI();
    this.buildForm();
  }

  configureUI(): void {
    if (this.data.type === 'order') {
      this.title = 'Заявка на услугу';
      this.buttonText = 'Оставить заявку';
      this.showServiceSelect = true;
    }

    if (this.data.type === 'consultation') {
      this.title = 'Закажите бесплатную консультацию!';
      this.buttonText = 'Заказать консультацию';
      this.showServiceSelect = false;
    }
  }

  buildForm(): void {
    if (this.showServiceSelect && this.data.service) {
      this.form.addControl('service', this.fb.control(this.data.service, Validators.required));
    }
  }

  sendOrder(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this._snackBar.open('Заполните все отмеченные поля');
      return;
    }

    if (this.form.value.name && this.form.value.phone) {

      const paramsRequest: RequestType = {
        type: this.data.type,
        name: this.form.value.name,
        phone: this.form.value.phone
      };

      if (this.form.value.service) {
        paramsRequest.service = this.form.value.service;
      }

      this.requestService.createRequest(paramsRequest)
        .subscribe({
          next: (data: DefaultResponseType): void => {
            if ((data as DefaultResponseType).error) {
              this.isErrorRequest = true;
              throw new Error((data as DefaultResponseType).message);
            }

            this.isSubmitted = true;
          },
          error: (errorResponse: HttpErrorResponse): void => {
            if (errorResponse.error && errorResponse.error.message) {
              this._snackBar.open(errorResponse.error.message);
            }

            this.isErrorRequest = true;
          }
        })
    }
  }

  close(): void {
    this.dialogRef.close();
  }
}
