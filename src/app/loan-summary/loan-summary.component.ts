import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoanService } from '../loan-service.service';

@Component({
  selector: 'app-loan-summary',
  templateUrl: './loan-summary.component.html'
})
export class LoanSummaryComponent implements OnInit {

  summary: any;

  constructor(
    private route: ActivatedRoute,
    private loanService: LoanService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loanService.getLoanSummary(id).subscribe(res => {
      this.summary = res;
    });
  }
}
