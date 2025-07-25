import { Component, OnInit } from '@angular/core';
import { InvoiceService } from '../../services/invoice';
import { InvoiceModel } from '../../model/Invoice'

@Component({
  selector: 'app-invoice',
  imports: [],
  templateUrl: './invoice.html',
})
export class Invoice implements OnInit {

  invoice!:InvoiceModel;

  constructor (private service:InvoiceService){}
  ngOnInit(): void {
    this.invoice = this.service.getInvoice();
  }

}
