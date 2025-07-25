import { Injectable } from '@angular/core';
import { InvoiceModel } from '../model/Invoice'
import { invoiceData } from '../data/invoice.data';


@Injectable({
  providedIn: 'root'
})


export class InvoiceService {
  private invoice:InvoiceModel = invoiceData;
  constructor() { }

  getInvoice():InvoiceModel{
    return this.invoice;
  }
}
                                                                                                                                                                                                                                                                                                                                                                                             