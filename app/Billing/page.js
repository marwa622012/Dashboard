import PageShell from '@/components/PageShell/PageShell';

const invoices = [
    { id: 'INV-0042', date: '01 Mar 2025', amount: '$29.00', status: 'Paid' },
    { id: 'INV-0041', date: '01 Feb 2025', amount: '$29.00', status: 'Paid' },
    { id: 'INV-0040', date: '01 Jan 2025', amount: '$29.00', status: 'Refunded' },
];

export default function Billing() {
    return (
        <PageShell title="Billing">
            <h5 className="mb-1">Billing</h5>
            <p className="text-secondary mb-4">Your invoices and payment method.</p>
            <div className="table-responsive">
                <table className="table mb-0">
                    <thead className="text-muted">
                        <tr className="opacity-50">
                            <th scope="col">Invoice</th>
                            <th scope="col">Date</th>
                            <th scope="col">Amount</th>
                            <th scope="col">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoices.map((invoice) => (
                            <tr key={invoice.id}>
                                <td className="fw-semibold">{invoice.id}</td>
                                <td className="opacity-75 small">{invoice.date}</td>
                                <td className="opacity-75">{invoice.amount}</td>
                                <td>
                                    <span className={`badge opacity-75 ${invoice.status === 'Paid' ? 'bg-success' : 'bg-secondary'}`}>
                                        {invoice.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </PageShell>
    );
}
