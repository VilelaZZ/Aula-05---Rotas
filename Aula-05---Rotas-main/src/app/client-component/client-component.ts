import { Client } from './../client';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';


@Component({
  selector: 'app-client-component',
  standalone: false,
  templateUrl: './client-component.html',
  styleUrl: './client-component.css',
})
export class ClientComponent{


  formGroupClient: FormGroup;

  clients : Client [] = [];

  constructor(private formBuilder: FormBuilder) {

    this.formGroupClient = formBuilder.group({
      id: [''],
      nome: [''],
      data: [''],
      cpf: [''],
      telefone: [''],
      email: [''],
      endereco: [''],
      estadocivil: [''],
        

    });
  }
 save() {
    this.clients.push(this.formGroupClient.value);
   this.formGroupClient.reset();
  }
}