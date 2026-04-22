import React from 'react';
import { Invoice } from '../types';
import { Table } from './Table';
import { cn } from '../lib/utils';
import { CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';

interface InvoicesProps {
  invoices: Invoice[];
}

export const Invoices: React.FC<InvoicesProps> = ({ invoices }) => {
  return (
    <div className="glass-card">
      <div className="p-6 border-b border-border flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Billing & Invoices</h2>
          <p className="text-sm text-secondary mt-1">Manage your financial records and status.</p>
        </div>
        <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg text-sm font-medium">
          <TrendingUp className="w-4 h-4" />
          +12.5% vs last month
        </div>
      </div>
      <Table headers={['Invoice ID', 'Title', 'Amount', 'Date', 'Status']}>
        {invoices.map((invoice) => (
          <tr key={invoice.id} className="hover:bg-slate-800/50 transition-colors">
            <td className="px-4 py-4 font-mono text-sm text-secondary">{invoice.id}</td>
            <td className="px-4 py-4 font-medium">{invoice.title}</td>
            <td className="px-4 py-4 font-bold text-text-primary">
              ${invoice.amount.toLocaleString()}
            </td>
            <td className="px-4 py-4 text-secondary">
              {new Date(invoice.date).toLocaleDateString()}
            </td>
            <td className="px-4 py-4">
              <span className={cn(
                "px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 w-fit border",
                invoice.status === 'Paid'
                  ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/20"
                  : "bg-rose-500/5 text-rose-400 border-rose-500/20"
              )}>
                {invoice.status === 'Paid' ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5" />
                )}
                {invoice.status}
              </span>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
};
