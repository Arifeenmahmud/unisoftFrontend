import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {LoanListComponent} from "./loan-list/loan-list.component";
import {LoanSummaryComponent} from "./loan-summary/loan-summary.component";

const routes: Routes = [


  { path: '', redirectTo: 'loans', pathMatch: 'full' },
  { path: 'loans', component: LoanListComponent },
  { path: 'loans/:id', component: LoanSummaryComponent },
  { path: '**', redirectTo: 'loans' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
