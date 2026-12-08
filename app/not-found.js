import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="not-found d-flex align-items-center justify-content-center">
            <div className="text-center">
                <h1 className="fw-bold mb-2">404</h1>
                <p className="text-secondary mb-4">This page does not exist.</p>
                <Link href="/Dashboard" className="btn bg-dark text-white px-4 py-2 rounded-3">
                    Back to the dashboard
                </Link>
            </div>
        </div>
    );
}
