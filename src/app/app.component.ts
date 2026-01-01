import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RiskHighlightDirective } from './app/risk-highlight.directive';

type LoanType = 'Home' | 'Car' | 'Personal';
type LoanStatus = 'Pending' | 'Approved' | 'Rejected';
type RiskLevel = 'Low' | 'Medium' | 'High';

interface Loan {
  customerName: string;
  amount: number;
  type: LoanType;
  status: LoanStatus;
  riskLevel: RiskLevel;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, RiskHighlightDirective],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
getApprovedTotal() {
throw new Error('Method not implemented.');
}
getHighRiskCount() {
throw new Error('Method not implemented.');
}
  title = 'Loan Mini Dashboard';

  // Demo data
  loans: Loan[] = [
    { customerName: 'Ravi Kumar',   amount: 800000, type: 'Home',    status: 'Pending',  riskLevel: 'High' },
    { customerName: 'Priya Sharma', amount: 300000, type: 'Car',     status: 'Approved', riskLevel: 'Medium' },
    { customerName: 'Amit Singh',   amount: 100000, type: 'Personal',status: 'Rejected', riskLevel: 'Low' }
  ];

  // Form model (ngModel)
  newLoan: Loan = {
    customerName: '',
    amount: 0,
    type: 'Personal',
    status: 'Pending',
    riskLevel: 'Low'
  };

  viewMode: 'list' | 'grid' | 'summary' = 'list';

  addLoan() {
    if (!this.newLoan.customerName || this.newLoan.amount <= 0) return;
    this.loans = [...this.loans, { ...this.newLoan }];
    this.newLoan = { customerName: '', amount: 0, type: 'Personal', status: 'Pending', riskLevel: 'Low' };
  }

  trackByKey(_: number, loan: Loan) {
    return `${loan.customerName}-${loan.amount}-${loan.type}`;
  }
}
