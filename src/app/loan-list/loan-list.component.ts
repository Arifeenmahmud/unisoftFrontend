import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoanService } from '../loan-service.service';
@Component({
  selector: 'app-loan-list',
  templateUrl: './loan-list.component.html'
})
export class LoanListComponent implements OnInit {

  loans: any[] = [];

  constructor(
    private loanService: LoanService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadLoans();
  }

  loadLoans(): void {
    this.loanService.getLoans().subscribe(res => {
      this.loans = res.content ?? res;
    });
  }

  viewSummary(id: number): void {
    this.router.navigate(['/loans', id]);
  }
}
